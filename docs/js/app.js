const scenes = document.querySelectorAll('.scene');

function showScene(id) {
  scenes.forEach(scene => {
    scene.classList.toggle('active', scene.id === id);
  });

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

showScene('opening');

document.getElementById('startBtn')?.addEventListener('click', () => {
  showScene('dedication');
});

document.querySelectorAll('.next-btn').forEach(button => {
  button.addEventListener('click', () => {
    showScene(button.dataset.next);
  });
});

document.getElementById('replayBtn')?.addEventListener('click', () => {
  showScene('opening');
});
