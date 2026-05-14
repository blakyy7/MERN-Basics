const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

require('./connection');

const productData = require('./model/productData');

// API to read data
app.get('/products', async (req, res) => {

    try {

        const data = await productData.find();

        console.log(data);

        res.json(data);

    } catch (error) {

        console.log(error);

        res.status(500).send('Error fetching data');

    }

});

// API for creating a new document
app.post('/newproduct', async (req, res) => {

    try {

        const item = req.body;

        const data = new productData(item);

        const savedItem = await data.save();

        res.send('Post Successful');

    } catch (error) {

        console.log(error);

        res.status(500).send('Error saving data');

    }

});

// Server listening
app.listen(PORT, () => {
    console.log(`server is listening at port number ${PORT}`);
});