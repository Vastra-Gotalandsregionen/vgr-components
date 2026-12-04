export const disabledExplanation = `Vid användning av \`disabled\`, notera:

  <ol>
  <li>Använd propen \`disabled\` sparsamt och med eftertanke då det kan vara förvirrande ur tillgänglighetsperspektiv.</li>
  <li>Om man måste använda disabled rekommenderas starkt att kombinera det med en förklarande text i \`srOnlyDisabledReason\`. Den läses upp av skärmläsare.</li>
  <li>För att kunna fokuseras vid tangentbordsnavigation får elementen i våra komponenter html-attributet aria-disabled i stället för äkta disabled. Som du kommer märka går det alltså att tabba till ett disabled element, men andra event avfyras inte.</li>
  </ol>
<a href="https://css-tricks.com/making-disabled-buttons-more-inclusive/" target="_blank">Lite goda tankar om disabled buttons</a> (liknande principer gäller för andra disabled element)`;
