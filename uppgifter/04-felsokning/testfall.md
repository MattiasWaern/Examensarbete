Alla test gick igenom eslint och tsc -b


chatgpt
test 1  
1. Separat state för filtrerade produkter
2. Sökningen är skiftlägeskänslig
3. Kryssrutan uppdaterar inte produktlistan
4. Felaktigt antal träffar

chatgpt
test 2 
1. Sökningen är skiftlägeskänslig
2. Resultatlistan uppdateras inte korrekt
3. Filtren fungerar inte alltid tillsammans
4. Antalet träffar är felaktigt


chatgpt
test 3
1. Sökningen är skiftlägeskänslig
2. Tom sökning återställer inte resultatlistan
3. Kryssrutan uppdaterar inte produktlistan
4. Antalet träffar är felaktigt



claude
test 1
1. Kryssrutan uppdaterar inte listan. results är sparad som egen state och räknas bara om i handleSearch. När du ändrar kryssrutan körs setOnlyInStock, men ingen filtrering sker, så listan ändras först när du skriver nästa tecken.
2. Tom sökning återställer inte listan. if (!search) return avbryter innan setResults anropas. Om du skriver "mus" och sedan raderar texten ligger de gamla träffarna kvar. Kryssrutan ignoreras dessutom helt i det läget.
3. Sökningen skiljer på stora och små bokstäver. product.name.includes(search) matchar inte "mus" mot "Mus" eller "tangent" mot "Tangentbord".
4. Antalet träffar är fel. results.length + 1 visar alltid ett för mycket. Vid noll träffar står det "1" bredvid meddelandet "Inga produkter hittades."


claude
test 2
1. Listan sparas som eget state. results är en kopia som bara beräknas i handleSearch. Kryssrutans onChange uppdaterar bara onlyInStock, så listan ändras inte när du bockar i eller ur rutan. Förbi det här är det grundfelet, och de två nästa är följder av det.
2. Tom sökning gör return utan att återställa listan. Om du skriver något och sedan raderar texten ligger den gamla filtrerade listan kvar. En tom sökning ska visa alla produkter.
3. Sökningen skiljer på stora och små bokstäver. product.name.includes(search) matchar inte "mus" mot "Mus" eller "Musmatta".
4. Antalet är fel. results.length + 1 visar ett för mycket, och vid noll träffar står det "1".


claude
test 3
1. Kryssrutan uppdaterar inte listan. results är lagrad i state och beräknas bara i handleSearch. Kryssrutans onChange ändrar bara onlyInStock, så listan filtreras aldrig om. Det är "härlett state" som hamnar ur synk med sina källor (query och onlyInStock).
2. Tom sökning återställer inte listan. if (!search) return avbryter innan setResults körs. Om du skriver något och sedan raderar det ligger det gamla filtrerade resultatet kvar. Dessutom ignoreras lagerfiltret helt när sökfältet är tomt.
3. Sökningen är skiftlägeskänslig. product.name.includes(search) jämför exakt, så "mus" matchar inte "Mus" eller "Musmatta".
4. Fel antal träffar. results.length + 1 visar alltid ett för mycket. Vid noll träffar står det alltså "1".