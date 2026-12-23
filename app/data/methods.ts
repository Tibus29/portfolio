export interface IMethodRole {
    limit: string
    name: string
    text: string
}

export interface IMethodChange {
    after: string
    before: string
    topic: string
}

export const METHOD_ROLES: IMethodRole[] = [
    { limit: 'Ne touche pas au code', name: 'Chef d’orchestre', text: 'Prépare la demande, pose les questions et répartit le travail.' },
    { limit: 'Travaille sur une demande précise', name: 'Développeur', text: 'Écrit le code en suivant les conventions du projet.' },
    { limit: 'Ne peut rien modifier', name: 'Relecteur', text: 'Cherche les erreurs et les écarts avec la demande.' },
    { limit: 'Suit un plan que je valide', name: 'Testeur', text: 'Vérifie le résultat et les effets de bord.' }
]

export const METHOD_CHANGES: IMethodChange[] = [
    { after: 'Je décris le besoin, les règles et les limites, puis je tranche.', before: 'Chaque ligne passe par mes mains.', topic: 'Écrire' },
    { after: 'Je relis tout ce qui est proposé avant de le partager.', before: 'Mes collègues relisent ce que j’ai écrit.', topic: 'Contrôler' },
    { after: 'Six retours développés dans la même journée, le 24 novembre 2026.', before: 'J’avance une demande après l’autre.', topic: 'Livrer' },
    { after: 'Je demande pourquoi, et je vérifie la réponse.', before: 'J’apprends en cherchant et en me trompant.', topic: 'Apprendre' }
]
