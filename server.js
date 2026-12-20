const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (request, response) => {
    const jsonFilePath = path.join(__dirname, 'data', 'person.json');

    fs.readFile(jsonFilePath, 'utf8', (error, dataFromFile) => {
        if (error) {
            console.error('JSON-faili lugemine ebaõnnestus:', error);
            return response.status(500).send('CV andmeid ei saanud laadida.');
        }

        let jsonData;

        try {
            jsonData = JSON.parse(dataFromFile);
        } catch (error) {
            console.error('JSON-fail on vigane:', error);
            return response.status(500).send('CV andmed on vigased.');
        }

        response.render('index', { person: jsonData });
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('Server töötab pordil: ' + PORT);
});
