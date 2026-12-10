On vous demande de créer un composant Angular nommé TestComponent avec test-component pour sélecteur.

Le composant doit déclarer un input de type Array<string> nommé inputData.

S'il n'y a pas de donnée en entrée (inputData vide ou manquant) , vous devez écrire "No data" dans un div avec id="noData".

Si le tableau inputData n'est pas vide, le div ne doit pas être présent dans le DOM de la page.

---
Si le tableau contient au moins un élément, vous devez écrire les chaines de caractères de ce tableau dans des divs séparés.

Ces divs doivent être les fils d'un div avec id="dataList". Si la longueur d'une chaine est impaire, alors le texte doit être écrit en rouge red, sinon en vert green.

Une prévisulisation est mise à votre disposition, son rendu HTML devrait être le suivant : 
```
<test-component>
    <div id="noData">No data</div>
    <div id="dataList"></div>
</test-component>

<test-component>
    <div id="dataList">
        <div style="color: red;">Odd</div>
    <div style="color: green;">Even</div>
    </div>
</test-component>
```
Attention : le rendu ci-dessous ne fonctionne pas immédiatement, car au départ, TestComponent ne possède pas l'input inputData.
Pour améliorer vos conditions de résolution, il est conseillé de commencer par l'ajouter.

Notes :

Un bloc de "Preview" est disponible pour vous permettre de débugguer votre code.
Il affiche votre composant ci-dessous. Vous pouvez l'ouvrir et le modifier à votre guise.
Ce bloc de "Preview" n'est pas pris en compte dans le calcul du score de votre code.