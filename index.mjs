import express from 'express';

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));


app.get('/', (req, res) => {
   

   res.render('home.ejs')
});

app.get('/pokemonInfo', async (req, res) => {
   let pokemon = req.query.favemons;
   let response = await fetch('https://graphqlpokemon.favware.tech/v8', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
         query: `
            {
               getFuzzyPokemon(pokemon: "${pokemon}") {
                  sprite
                  num
                  species
                  color
                  bulbapediaPage
                  baseStats {
                 attack
                 defense
                 hp
                 specialattack
                 specialdefense
                 speed
               }
                  types {
                     name
                  }
               }
            }
         `
      })
   });
   let data = await response.json();
   let pokemonInfo = data.data.getFuzzyPokemon[0];
   res.render('favemons.ejs', { pokemonInfo, pokemon })
});

app.listen(3000, () => {
   console.log('server started');
});
