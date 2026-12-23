// Portrait et courbes de niveau, en WebGL 2 sans bibliothèque.
// Une tache liquide suit le pointeur : à l'intérieur, la photo laisse place au relief du visage.

const TRAIL_LENGTH = 14
const RELIEF_SIZE_PX = 130
const MAX_PIXEL_RATIO = 1.5
const IDLE_DELAY_S = 1.6
const SLOW_FRAME_MS = 70
const MEASURED_FRAMES = 24
const MEASURE_LIMIT_MS = 900
const PAUSE_MS = 1000

const VERTEX_SHADER = `#version 300 es
in vec2 position;
out vec2 uv;
void main() {
    uv = position * .5 + .5;
    gl_Position = vec4(position, 0., 1.);
}`

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform vec2 uSize;
uniform vec4 uFrame;
uniform float uTime;
uniform float uFade;
uniform vec3 uTrail[${TRAIL_LENGTH}];
uniform vec3 uPaper, uInk, uAccent;
uniform sampler2D uPortrait, uRelief;

float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

float contour(float level, float width) {
    float d = abs(fract(level - .5) - .5) / max(fwidth(level), 1e-5);
    return 1. - smoothstep(width, width + 1., d);
}

// Interpolation bicubique : sans elle, les courbes du visage sont en escalier
vec4 cubic(float t) {
    vec4 n = vec4(1., 2., 3., 4.) - t, c = n * n * n;
    float x = c.x, y = c.y - 4. * c.x, z = c.z - 4. * c.y + 6. * c.x;
    return vec4(x, y, z, 6. - x - y - z) / 6.;
}

float readRelief(vec2 at) {
    vec2 size = vec2(${RELIEF_SIZE_PX}.), q = at * size - .5, f = fract(q);
    q -= f;
    vec4 X = cubic(f.x), Y = cubic(f.y), c = q.xxyy + vec2(-.5, 1.5).xyxy;
    vec4 g = vec4(X.xz + X.yw, Y.xz + Y.yw), k = (c + vec4(X.yw, Y.yw) / g) / size.xxyy;
    float sx = g.x / (g.x + g.y), sy = g.z / (g.z + g.w);
    return mix(mix(texture(uRelief, k.yw).r, texture(uRelief, k.xw).r, sx), mix(texture(uRelief, k.yz).r, texture(uRelief, k.xz).r, sx), sy);
}

void main() {
    vec2 pixel = vec2(uv.x, 1. - uv.y) * uSize, p = pixel / uSize.y;
    float ground = noise(p * 1.5 + vec2(uTime * .012, 3.)) * .65 + noise(p * 2.9 + vec2(9., uTime * .016)) * .35;
    float groundLine = contour(ground * 8., .25);

    vec2 at = (pixel - uFrame.xy) / uFrame.zw;
    float inside = step(0., at.x) * step(at.x, 1.) * step(0., at.y) * step(at.y, 1.);
    vec4 photo = texture(uPortrait, clamp(at, 0., 1.)) * inside;
    vec3 skin = photo.rgb / max(photo.a, .001);

    vec3 paper = mix(uPaper, mix(uPaper, uInk, .45), uFade);
    float grey = dot(skin, vec3(.299, .587, .114));
    skin = mix(skin, mix(uInk * .55, uPaper * .92, grey), uFade);
    vec3 front = mix(mix(paper, mix(paper, uInk, .17), groundLine), skin, photo.a);

    float body = smoothstep(.45, .55, photo.a);
    float level = readRelief(clamp(at, 0., 1.)) * 12.6 + .31;
    float faceLine = contour(level, .55) * body * smoothstep(0., .012, fwidth(level));
    float edge = (1. - smoothstep(0., 1.6, abs(photo.a - .5) / max(fwidth(photo.a), 1e-4))) * inside;
    vec3 back = mix(uInk, mix(uInk, uAccent, .28), groundLine * (1. - body));
    // La signature s'écrit dans la même couleur : les courbes pâlissent pour qu'elle reste lisible par-dessus
    back = mix(mix(back, uInk * .72, body), mix(uAccent, uInk, .6 * uFade), max(faceLine, edge));

    vec2 w = p + .075 * (vec2(noise(p * 3.2 + uTime * .22), noise(p * 3.2 + 17. - uTime * .18)) - .5);
    float field = 0.;
    for (int i = 0; i < ${TRAIL_LENGTH}; i++) {
        vec2 d = w - uTrail[i].xy;
        d.y *= 1.75;
        field += uTrail[i].z * uTrail[i].z / (dot(d, d) + 1e-4);
    }
    field *= .62 + .9 * noise(vec2(p.x * 1.1 - uTime * .1, p.y * 6.5));
    float edgeWidth = fwidth(field);
    color = vec4(mix(front, back, smoothstep(1. - edgeWidth, 1. + edgeWidth, field)), 1.);
}`

export interface IPortraitReliefOptions {
    canvas: HTMLCanvasElement
    colors: { accent: string; ink: string; paper: string }
    onSlow: () => void
    pointerTarget: HTMLElement
    portrait: HTMLImageElement
    relief: HTMLImageElement
}

export interface IPortraitRelief {
    dispose: () => void
    setFade: (fade: number) => void
}

const toRgb = (hex: string): number[] => {
    const value = Number.parseInt(hex.slice(1), 16)
    return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255]
}

const compileProgram = (gl: WebGL2RenderingContext): WebGLProgram => {
    const program = gl.createProgram()
    const sources: [number, string][] = [
        [gl.VERTEX_SHADER, VERTEX_SHADER],
        [gl.FRAGMENT_SHADER, FRAGMENT_SHADER]
    ]
    sources.forEach(([type, source]) => {
        const shader = gl.createShader(type)
        if (!shader) throw new Error('Shader indisponible')
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader invalide')
        gl.attachShader(program, shader)
    })
    gl.linkProgram(program)
    return program
}

const loadTexture = (gl: WebGL2RenderingContext, unit: number, image: HTMLImageElement, { isPremultiplied }: { isPremultiplied: boolean }) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, isPremultiplied)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
}

export const createPortraitRelief = ({ canvas, colors, onSlow, pointerTarget, portrait, relief }: IPortraitReliefOptions): IPortraitRelief | undefined => {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false })
    if (!gl) return undefined

    const program = compileProgram(gl)
    gl.useProgram(program)
    const uniform = (name: string) => gl.getUniformLocation(program, name)

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    loadTexture(gl, 0, portrait, { isPremultiplied: true })
    loadTexture(gl, 1, relief, { isPremultiplied: false })
    gl.uniform1i(uniform('uPortrait'), 0)
    gl.uniform1i(uniform('uRelief'), 1)
    gl.uniform3fv(uniform('uPaper'), toRgb(colors.paper))
    gl.uniform3fv(uniform('uInk'), toRgb(colors.ink))
    gl.uniform3fv(uniform('uAccent'), toRgb(colors.accent))

    const uniforms = { fade: uniform('uFade'), frame: uniform('uFrame'), size: uniform('uSize'), time: uniform('uTime'), trail: uniform('uTrail') }
    const face = { x: 0.8, y: 0.5 }
    const target = { x: 0.8, y: 0.5 }
    const trail = Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0.8, y: 0.5 }))
    let height = 1
    let lastMoveS = -IDLE_DELAY_S
    let isVisible = true
    let frame = 0
    let previousMs = 0
    let measuredFrames = 0
    let measuredMs = 0

    const resize = () => {
        const { height: boxHeight, width: boxWidth } = canvas.getBoundingClientRect()
        if (!boxWidth || !boxHeight) return
        const ratio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO)
        height = boxHeight
        canvas.width = boxWidth * ratio
        canvas.height = boxHeight * ratio
        gl.viewport(0, 0, canvas.width, canvas.height)
        // Même cadrage que l'image de secours (voir .portrait-frame dans le composant)
        const side = Math.min(boxHeight * 0.96, boxWidth * 1.3)
        const left = (boxWidth - side) / 2
        const top = boxHeight - side * 0.915
        gl.uniform2f(uniforms.size, boxWidth, boxHeight)
        gl.uniform4f(uniforms.frame, left, top, side, side)
        face.x = (left + side * 0.52) / boxHeight
        face.y = (top + side * 0.47) / boxHeight
    }

    const draw = (timeS: number) => {
        if (timeS - lastMoveS > IDLE_DELAY_S) {
            target.x = face.x + 0.2 * Math.sin(timeS * 0.55)
            target.y = face.y + 0.13 * Math.sin(timeS * 0.83 + 1)
        }
        trail.forEach((point, index) => {
            const leader = trail[index - 1] ?? target
            const speed = index === 0 ? 0.16 : 0.3
            point.x += (leader.x - point.x) * speed
            point.y += (leader.y - point.y) * speed
        })
        gl.uniform1f(uniforms.time, timeS)
        gl.uniform3fv(uniforms.trail, trail.flatMap(({ x, y }, index) => [x, y, 0.072 * (1 - (index / TRAIL_LENGTH) * 0.75)]))
        gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const loop = (timeMs: number) => {
        frame = requestAnimationFrame(loop)
        if (!isVisible || document.hidden) {
            previousMs = 0
            return
        }
        draw(timeMs / 1000)

        // Sur un appareil trop lent, l'effet s'efface et la photo reste.
        // Une longue pause n'est pas de la lenteur : c'est un onglet resté en arrière-plan.
        const elapsedMs = timeMs - previousMs
        if (previousMs && elapsedMs < PAUSE_MS && measuredFrames < MEASURED_FRAMES) {
            measuredFrames++
            measuredMs += elapsedMs
            if (measuredMs > MEASURE_LIMIT_MS || measuredFrames === MEASURED_FRAMES) {
                const isSlow = measuredMs / measuredFrames > SLOW_FRAME_MS
                measuredFrames = MEASURED_FRAMES
                if (isSlow) {
                    dispose()
                    onSlow()
                }
            }
        }
        previousMs = timeMs
    }

    const handlePointerMove = (event: PointerEvent) => {
        const { left, top } = canvas.getBoundingClientRect()
        target.x = (event.clientX - left) / height
        target.y = (event.clientY - top) / height
        lastMoveS = performance.now() / 1000
    }

    const resizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
        isVisible = entry?.isIntersecting ?? true
    })

    const dispose = () => {
        cancelAnimationFrame(frame)
        resizeObserver.disconnect()
        visibilityObserver.disconnect()
        pointerTarget.removeEventListener('pointermove', handlePointerMove)
        gl.getExtension('WEBGL_lose_context')?.loseContext()
    }

    resize()
    resizeObserver.observe(canvas)
    visibilityObserver.observe(canvas)
    pointerTarget.addEventListener('pointermove', handlePointerMove, { passive: true })
    frame = requestAnimationFrame(loop)

    return {
        dispose,
        setFade: (fade: number) => gl.uniform1f(uniforms.fade, fade)
    }
}
