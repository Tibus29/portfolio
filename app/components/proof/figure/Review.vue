<script setup lang="ts">
const CODE_BEFORE = `customers.filter((customer) => {
  if (customer.name.includes(search)) return true
  if (customer.city.includes(search)) return true
  if (String(customer.number).includes(search)) return true
  return false
})`

const CODE_AFTER = `const FIELDS = ['name', 'city', 'number']
const text = search.toLowerCase()

customers.filter((customer) =>
  FIELDS.some((field) =>
    String(customer[field]).toLowerCase().includes(text)
  )
)`
</script>

<template>
    <figure>
        <div class="grid gap-5 lg:grid-cols-2">
            <SharedCodeBlock
                :code="CODE_BEFORE"
                title="Avant la relecture : la même règle, écrite trois fois"
            />
            <SharedCodeBlock
                :code="CODE_AFTER"
                title="Après : une liste de champs, une seule règle"
            />
        </div>
        <SharedFigureCaption>
            Exemple équivalent, réécrit pour ce portfolio. La mise en minuscules est la correction ajoutée plus tard : ma première version simplifiée l’avait oubliée.
        </SharedFigureCaption>
    </figure>
</template>
