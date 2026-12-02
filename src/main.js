import './style.css'

const year = document.querySelector('[data-year]')
if (year) year.textContent = new Date().getFullYear()

const head = document.querySelector('.site-head')
if (head) {
  const markStuck = () => head.classList.toggle('is-stuck', window.scrollY > 8)
  markStuck()
  window.addEventListener('scroll', markStuck, { passive: true })
}
