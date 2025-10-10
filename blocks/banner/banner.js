export default function decorate(block) {
  const wrapper = document.createElement('div');
  wrapper.className = 'banner-wrapper';

  const content = document.createElement('div');
  content.className = 'banner-content';

  // Move all content from block rows into the content div
  [...block.children].forEach((row) => {
    while (row.firstElementChild) {
      content.append(row.firstElementChild);
    }
  });

  wrapper.append(content);
  block.replaceChildren(wrapper);
}
