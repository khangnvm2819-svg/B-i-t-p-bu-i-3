```javascript
const express = require("express");
const app = express();

app.get("/search", (req, res) => {
    const keyword = req.query.q;

    if (typeof keyword !== "string" || !keyword.trim()) {
        return res.status(400).json({
            error: "Missing keyword"
        });
    }

    let page = 1;

    if (req.query.page !== undefined) {
        const pageValue = req.query.page;

        if (!/^[0-9]+$/.test(pageValue)) {
            return res.status(400).json({
                error: "Invalid page"
            });
        }

        page = Number(pageValue);

        if (!Number.isSafeInteger(page) || page <= 0) {
            return res.status(400).json({
                error: "Invalid page"
            });
        }
    }

    return res.status(200).json({
        q: keyword.trim(),
        page: page
    });
});

const port = 3000;
app.listen(port, () => {
    console.log("Bai 4.1 running at port", port);
});
```