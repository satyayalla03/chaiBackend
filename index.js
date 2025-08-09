// express.js server
// server is a brain

// to hide sensitive information
require('dotenv').config()
const express = require('express')
// import express from "express"

const app = express()
// creating an instance
const port = 4000


const githubData = {
  "login": "satyayalla03",
  "id": 152374273,
  "node_id": "U_kgDOCRUMAQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/152374273?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/satyayalla03",
  "html_url": "https://github.com/satyayalla03",
  "followers_url": "https://api.github.com/users/satyayalla03/followers",
  "following_url": "https://api.github.com/users/satyayalla03/following{/other_user}",
  "gists_url": "https://api.github.com/users/satyayalla03/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/satyayalla03/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/satyayalla03/subscriptions",
  "organizations_url": "https://api.github.com/users/satyayalla03/orgs",
  "repos_url": "https://api.github.com/users/satyayalla03/repos",
  "events_url": "https://api.github.com/users/satyayalla03/events{/privacy}",
  "received_events_url": "https://api.github.com/users/satyayalla03/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 5,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2023-11-29T07:27:35Z",
  "updated_at": "2025-08-09T09:20:08Z"

}

app.get('/github', (req, res) =>{
    res.json(githubData)
})

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/satya', (req, res) => {
    res.send('Hello Satyaa!')
})


app.get('/twitter', (req, res) => {
    res.send('satyaYalla')
})


app.get('/login', (req, res) => {
    res.send('<h1>Please login at CaC</h1>')
})

app.get('/youtube', (req, res) => {
    res.send('<h2>chai aur code</h2>')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
