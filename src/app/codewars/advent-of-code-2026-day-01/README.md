## Advent of Code 2026 — Jour 1

Un inventaire contient une liste d'identifiants numériques. Créez un composant
Angular `InventoryComponent` (`inventory-component`) qui reçoit cette liste dans
l'input signal `inventory`.

Quand l'utilisateur clique sur le bouton, le composant doit compter combien de
fois chaque identifiant apparaît, sélectionner les trois identifiants les plus
fréquents, multiplier ces trois identifiants puis émettre le résultat avec
l'output `product`.

En cas d'égalité de fréquence, les identifiants les plus petits sont prioritaires.
L'inventaire contient toujours au moins trois identifiants distincts.

Le composant `PreviewComponent` fournit un exemple d'utilisation. Ne le touchez
pas pour réaliser le kata. Les tests vérifient le calcul ainsi que le départage
des égalités.
