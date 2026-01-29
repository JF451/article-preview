const footer = document.getElementById('my-footer');
const btn = document.querySelector('.share-btn');

btn.addEventListener('click', function () {
  if (footer.style.display === 'none') {
    footer.style.display = 'flex';
  } else {
    footer.style.display = 'none';
  }
});
