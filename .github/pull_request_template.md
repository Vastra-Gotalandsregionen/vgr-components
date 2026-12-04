## Checklista för ny komponent

Gäller bara MR:er som lägger till en ny komponent, ta annars bort den här listan. Om en punkt på listan är irrelevant för komponenten kan den plockas bort.

- [ ] Konventioner och struktur för projektets komponenter efterföljs så gott det går. Kolla på existerande komponenter och försök följa ungefär samma stil
- [ ] Props och slots är väl avvägda
  - [ ] Använd inte slots utan att det är väl motiverat, eftersom "vad som helst" tekniskt sett kan hamna i dem
  - [ ] Lägg inte till props "utifall att". Det är mycket svårare att fasa ut etablerade props än att lägga till vid behov
  - [ ] Props som bör vara obligatoriska är markerade med `!`
- [ ] Komponenten är väl typad och inga `any` introduceras
- [ ] Komplext byggande av t ex props och classes görs på ett så läsbart sätt som möjligt
- [ ] Kod som upprepas mycket görs till återanvändbar på något lämpligt sätt (t ex en intern komponent eller en helper-fil)
- [ ] Tillgänglighetstester gjorda och ok
  - [ ] Semantiskt korrekta element används
  - [ ] Tangentbordsnavigering fungerar korrekt
  - [ ] aria-attribut efter behov sätts och läses tydligt av skärmläsare
  - [ ] Disabled sköts enligt projektets konvention
  - [ ] Komponenten skalar/justeras fint vid zoomning och responsiva brytpunkter
  - [ ] Komponenten funkar som den ska i darkmode (stämmer överens med färgerna i Figma)
- [ ] Komponenten stämmer med design
  - [ ] Den matchar prototypen i Figma
  - [ ] Eventuella frågetecken är avstämda och justerade med UX-designer
- [ ] Det finns ett Storybook-avsnitt, och:
  - [ ] Ordning och struktur följer projektets konvention
  - [ ] Alla props är hanterade, och relevanta varianter har sina egna stories
  - [ ] Det finns en docs-story med en `description` som
    - förklarar vad man behöver veta om komponenten
    - länkar till motsvarande sida i zeroheight
- [ ] Det finns ett spec-test som testar rimliga scenarios, utan att vara för strikt
- [ ] Komponenten har byggts till alla 3 ramverk och testats i sandbox-apparna för respektive
