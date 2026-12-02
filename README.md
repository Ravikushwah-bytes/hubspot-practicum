# Integrating With HubSpot I: Foundations Practicum

A Node.js, Express, Axios, and Pug application that reads and creates HubSpot custom object records.

## Custom object used in this example

Create a custom object named **Pets** in your HubSpot developer test account. Create these properties and confirm their internal names are exactly:

| Label | Internal name | Type |
|---|---|---|
| Name | `name` | Single-line text |
| Breed | `breed` | Single-line text |
| Age | `age` | Number |

Add at least three records and associate the custom object with Contacts, as required by the practicum.

## HubSpot private app permissions

Enable these scopes with read and write access:

- `crm.schemas.custom`
- `crm.objects.custom`
- `crm.objects.contacts`

Never commit your private app access token.

## Setup

1. Install Node.js.
2. Fork the official starter repository as instructed by HubSpot Academy. This project is a code scaffold; it does not replace the required fork.
3. In your project directory, run `npm install`.
4. Copy `.env.example` to `.env`.
5. Add your private app access token and custom object type ID to `.env`.
6. Run `npm start`.
7. Open http://localhost:3000.

## Custom object list URL

After creating your custom object, add your own test account ID and custom object ID to this URL and keep the resulting link here:

`https://app.hubspot.com/contacts/YOUR_TEST_ACCOUNT_ID/objects/YOUR_CUSTOM_OBJECT_ID/views/all/list`

## Routes

- `GET /` — retrieves custom object records and displays them in a table.
- `GET /update-cobj` — renders the record creation form.
- `POST /update-cobj` — creates a custom object record and redirects to the homepage.

## Important

- The `.env` file is excluded from Git by `.gitignore`.
- Confirm the custom object's actual object type ID in your HubSpot account. Do not use the display label unless it is the actual API object type ID.
- This example assumes the property internal names are `name`, `breed`, and `age`. Update the code if your internal names differ.
- The example retrieves up to 100 records in one request.
- Complete the work yourself and make regular commits. HubSpot Academy checks repository revision history.
- Follow the Academy instructions to fork the official repository, merge your working branch into `main`, and submit your public GitHub repository URL. Do not submit this ZIP as the practicum answer.
