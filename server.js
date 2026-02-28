console.log("Starting the engine..."); // This MUST show up immediately

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 10000;

app.get('/', (req, res) => {
    res.send('API is Online! ✅');
});

app.listen(PORT, () => {
    console.log(`=================================`);
    console.log(`🚀 SERVER IS LIVE AT: http://localhost:${PORT}`);
    console.log(`=================================`);
});