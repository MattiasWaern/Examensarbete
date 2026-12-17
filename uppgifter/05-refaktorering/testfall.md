chatgpt test 1 vad som ändrats:
TypeScript-typer: Lade till Product och Quantities för tydligare datatyper.

Konstanter: Samlade gränsvärdena 0 och 5 i MIN_QUANTITY och MAX_QUANTITY.

Återanvändbara funktioner: Flyttade logiken för att hämta och uppdatera antal till getQuantity och updateQuantity.

Tydligare beräkningar: Beräknar totalsumma och totalt antal separat, vilket gör JSX-koden mer lättläst.

Tom varukorg: Använder isCartEmpty i stället för att upprepa en every-kontroll.

Töm varukorgen: Flyttade återställningen till funktionen clearCart.


chatgpt test 2 vad som ändrats:
1. TypeScript-typer: Lade till Product och Quantities för tydligare datatyper och bättre typkontroll.

2. Konstanter för gränsvärden: Introducerade MIN_QUANTITY och MAX_QUANTITY för att slippa hårdkodade gränser på flera ställen.

3. Återanvändbar funktion för antal: updateQuantity() hanterar både ökning och minskning. Det minskar duplicerad kod och säkerställer att antalet alltid ligger mellan 0 och 5.

4. Separata beräkningar: Flyttade uträkningen av totalt antal varor och totalsumma till variablerna totalItems och totalPrice. Det gör JSX:en lättare att läsa.

5. Tydligare variabelnamn: Bytte exempelvis p mot product och n mot total.

6. Separat tömningsfunktion: Flyttade återställningen av varukorgen till clearCart().


chatgpt test 3 vad som ändrats:
1. Lagt till TypeScript-typer

Product beskriver produktens struktur.

Quantities beskriver hur produktantal lagras.

Gör koden tydligare och minskar risken för typfel.

2. Samlat logiken för antal i updateQuantity

En gemensam funktion hanterar både ökning och minskning.

Minimiantalet är fortfarande 0 och maxantalet 5.

Undviker duplicerad kod i knapparnas onClick.

3. Skapat getQuantity

Samlar hanteringen av produkter som saknar ett registrerat antal.

Gör att standardvärdet alltid är 0.

4. Flyttat beräkningar till egna variabler

totalItems räknar det totala antalet varor.

totalPrice räknar totalsumman.

isCartEmpty kontrollerar om varukorgen är tom.

Gör JSX-koden mer lättläst.

5. Skapat clearCart Samlar logiken för att tömma varukorgen i en egen funktion.