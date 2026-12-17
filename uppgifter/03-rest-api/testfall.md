Alla tester gick igenom för dom olika versionerna förutom claudes sista, där fick vi upp ett fel i konsolen:

"error  Error: Calling setState synchronously within an effect can trigger cascading renders"

Vilket är intressant att se eftersom alla dom andra försöken var helt felfria.

tester i terminalen: npx eslint src & npx tsc -b