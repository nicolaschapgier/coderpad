Créez un composant Angular nommé `InputOutputComponent`, avec le sélecteur
`input-output-component`.

Le composant reçoit un input signal `label` de type `string` et expose un output
`action` de type `string`. Complétez son template pour afficher la valeur de
`label` dans le bouton et émettre cette même valeur dans `action` quand
l'utilisateur clique sur le bouton.

Le composant `PreviewComponent` montre comment lui passer l'input et recevoir
l'output. Ne touchez pas à `PreviewComponent` ni à `InputOutputComponent` dans
le fichier de test pour réaliser le kata.

Les tests vérifient l'affichage de l'input et l'émission de l'output. Ils
échouent tant que le template du composant n'est pas complété.
