export default function decorate(block) {
  const wrapper = document.createElement('div');
  wrapper.className = 'quote-wrapper';

  const content = document.createElement('div');
  content.className = 'quote-content';

  // Get the rows - first column is quote text, second column is author
  const rows = [...block.children];

  if (rows.length > 0) {
    const cols = [...rows[0].children];

    // First column: quote text
    if (cols[0]) {
      const quoteText = document.createElement('blockquote');
      quoteText.className = 'quote-text';
      while (cols[0].firstElementChild) {
        quoteText.append(cols[0].firstElementChild);
      }
      content.append(quoteText);
    }

    // Second column: author
    if (cols[1]) {
      const author = document.createElement('p');
      author.className = 'quote-author';
      while (cols[1].firstElementChild) {
        author.append(cols[1].firstElementChild);
      }
      content.append(author);
    }
  }

  wrapper.append(content);
  block.replaceChildren(wrapper);
}
