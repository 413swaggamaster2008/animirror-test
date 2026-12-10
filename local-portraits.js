const pagesPortraits={}
for(const c of allCharacters)c.image=Object.hasOwn(pagesPortraits,c.id)?pagesPortraits[c.id]:''
