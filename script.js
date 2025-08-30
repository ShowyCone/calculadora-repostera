const ingredientsList = document.getElementById('ingredients-list')
const addIngredientBtn = document.getElementById('add-ingredient')
const calcBtn = document.getElementById('calc-btn')
const percentagesDiv = document.getElementById('percentages')
const scaleIngredientSelect = document.getElementById('scale-ingredient')
const scaleAmountInput = document.getElementById('scale-amount')
const scaleBtn = document.getElementById('scale-btn')
const scaledResultDiv = document.getElementById('scaled-result')

let ingredients = []

function createIngredientRow(name = '', grams = '') {
  const div = document.createElement('div')
  div.className = 'ingredient-row'
  div.style.display = 'flex'
  div.style.gap = '8px'
  div.style.marginBottom = '6px'

  const nameInput = document.createElement('input')
  nameInput.type = 'text'
  nameInput.placeholder = 'Nombre'
  nameInput.value = name
  nameInput.className = 'input-number'
  nameInput.style.flex = '2'

  const gramsInput = document.createElement('input')
  gramsInput.type = 'number'
  gramsInput.placeholder = 'Gramos'
  gramsInput.value = grams
  gramsInput.min = '0'
  gramsInput.step = 'any'
  gramsInput.className = 'input-number'
  gramsInput.style.flex = '1'

  const removeBtn = document.createElement('button')
  removeBtn.type = 'button'
  removeBtn.textContent = '✕'
  removeBtn.style.background = '#f87171'
  removeBtn.style.color = '#fff'
  removeBtn.style.border = 'none'
  removeBtn.style.borderRadius = '6px'
  removeBtn.style.cursor = 'pointer'
  removeBtn.style.padding = '0 10px'
  removeBtn.style.fontWeight = 'bold'
  removeBtn.style.fontSize = '1.1rem'

  removeBtn.onclick = () => {
    ingredientsList.removeChild(div)
    updateScaleOptions()
  }

  div.appendChild(nameInput)
  div.appendChild(gramsInput)
  div.appendChild(removeBtn)
  return div
}

function addIngredientRow() {
  ingredientsList.appendChild(createIngredientRow())
  updateScaleOptions()
}

addIngredientBtn.addEventListener('click', addIngredientRow)

// Inicialmente dos ingredientes
addIngredientRow()
addIngredientRow()

function getIngredientsFromDOM() {
  const rows = ingredientsList.querySelectorAll('.ingredient-row')
  const arr = []
  rows.forEach((row) => {
    const name = row.children[0].value.trim()
    const grams = parseFloat(row.children[1].value)
    if (name && !isNaN(grams) && grams > 0) {
      arr.push({ name, grams })
    }
  })
  return arr
}

function calcularPorcentajes() {
  ingredients = getIngredientsFromDOM()
  if (ingredients.length < 2) {
    percentagesDiv.textContent =
      'Agrega al menos dos ingredientes con nombre y gramos.'
    return
  }
  const total = ingredients.reduce((sum, ing) => sum + ing.grams, 0)
  let html = `<b>Total: ${total.toFixed(2)} g</b><ul style="margin-top:8px;">`
  ingredients.forEach((ing) => {
    const percent = ((ing.grams / total) * 100).toFixed(2)
    html += `<li><b>${ing.name}</b>: ${ing.grams} g (${percent}%)</li>`
  })
  html += '</ul>'
  percentagesDiv.innerHTML = html
  updateScaleOptions()
}

calcBtn.addEventListener('click', calcularPorcentajes)

function updateScaleOptions() {
  const arr = getIngredientsFromDOM()
  scaleIngredientSelect.innerHTML = ''
  arr.forEach((ing) => {
    const opt = document.createElement('option')
    opt.value = ing.name
    opt.textContent = ing.name
    scaleIngredientSelect.appendChild(opt)
  })
}

function escalarReceta(e) {
  e.preventDefault()
  ingredients = getIngredientsFromDOM()
  if (ingredients.length < 2) {
    scaledResultDiv.textContent = 'Agrega al menos dos ingredientes.'
    return
  }
  const total = ingredients.reduce((sum, ing) => sum + ing.grams, 0)
  const selectedName = scaleIngredientSelect.value
  const selected = ingredients.find((ing) => ing.name === selectedName)
  const newAmount = parseFloat(scaleAmountInput.value)
  if (!selected || isNaN(newAmount) || newAmount <= 0) {
    scaledResultDiv.textContent = 'Selecciona ingrediente y cantidad válida.'
    return
  }
  // Regla de tres: Si el ingrediente original era X gramos y el total era Y, ahora el ingrediente será newAmount, ¿cuánto será el total y los otros ingredientes?
  const factor = newAmount / selected.grams
  let html = `<b>Receta escalada (usando ${newAmount} g de ${selected.name}):</b><ul style="margin-top:8px;">`
  ingredients.forEach((ing) => {
    const scaled = ing.grams * factor
    html += `<li><b>${ing.name}</b>: ${scaled.toFixed(2)} g</li>`
  })
  html += `<li><b>Total:</b> ${(total * factor).toFixed(2)} g</li></ul>`
  scaledResultDiv.innerHTML = html
}

scaleBtn.addEventListener('click', escalarReceta)
