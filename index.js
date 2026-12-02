require("dotenv").config();

const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const OBJECT_TYPE_ID = process.env.HUBSPOT_OBJECT_TYPE_ID;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const hubspot = axios.create({
  baseURL: "https://api.hubapi.com",
  headers: {
    Authorization: `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`,
    "Content-Type": "application/json",
  },
});

function checkConfiguration() {
  if (!process.env.HUBSPOT_ACCESS_TOKEN || !OBJECT_TYPE_ID) {
    throw new Error(
      "Missing HUBSPOT_ACCESS_TOKEN or HUBSPOT_OBJECT_TYPE_ID in .env"
    );
  }
}

// Route 1: Display custom object records
app.get("/", async (req, res) => {
  try {
    checkConfiguration();
    const response = await hubspot.get(
      `/crm/v3/objects/${encodeURIComponent(OBJECT_TYPE_ID)}`,
      {
        params: {
          properties: "name,breed,age",
          limit: 100,
        },
      }
    );

    res.render("homepage", {
      title: "HubSpot Pets | Practicum",
      pets: response.data.results || [],
    });
  } catch (error) {
    console.error("HubSpot GET error:", error.response?.data || error.message);
    res.status(500).send(
      "Unable to retrieve records. Check your .env values, object type ID, property internal names, and private app permissions."
    );
  }
});

// Route 2: Show the custom object form
app.get("/update-cobj", (req, res) => {
  res.render("updates", {
    title: "Update Custom Object Form | Integrating With HubSpot I Practicum",
  });
});

// Route 3: Create a custom object record
app.post("/update-cobj", async (req, res) => {
  try {
    checkConfiguration();
    const { name, breed, age } = req.body;

    await hubspot.post(
      `/crm/v3/objects/${encodeURIComponent(OBJECT_TYPE_ID)}`,
      {
        properties: {
          name: String(name || "").trim(),
          breed: String(breed || "").trim(),
          age: String(age || "").trim(),
        },
      }
    );

    res.redirect("/");
  } catch (error) {
    console.error("HubSpot POST error:", error.response?.data || error.message);
    res.status(500).send(
      "Unable to create the record. Check the form fields, property internal names, object type ID, and private app permissions."
    );
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
