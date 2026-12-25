```javascript
const express = require("express");
const app = express();

app.use(express.json());

const searches = [];
let nextId = 1;

// POST /searches
app.post("/searches", (req, res) => {
    const keyword = req.body?.keyword;

    if (typeof keyword !== "string" || !keyword.trim()) {
        return res.status(400).json({
            error: "Keyword is required"
        });
    }

    const search = {
        id: nextId++,
        keyword: keyword.trim()
    };

    searches.push(search);

    return res.status(201).json(search);
});

// GET /searches
app.get("/searches", (req, res) => {
    return res.status(200).json(searches);
});

// DELETE /searches/:id
app.delete("/searches/:id", (req, res) => {
    const idValue = req.params.id;

    if (!/^[0-9]+$/.test(idValue)) {
        return res.status(400).json({
            error: "Invalid id"
        });
    }

    const id = Number(idValue);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid id"
        });
    }

    const index = searches.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Search not found"
        });
    }

    searches.splice(index, 1);

    return res.status(204).send();
});

const port = 3000;
app.listen(port, () => {
    console.log("Bai 4.3 running at port", port);
});
```