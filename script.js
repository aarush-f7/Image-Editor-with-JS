let filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    // exposure: {
    //     value: 100,
    //     min: 0,
    //     max: 200,
    //     unit: "%"
    // },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
}


const imageCanvas = document.querySelector("#image-canvas")
const canvasCtx = imageCanvas.getContext("2d")
const filtersContainer = document.querySelector(".filters")
const imgInput = document.querySelector("#image-input")
const reSet = document.querySelector("#reset-btn")
const DownLoad = document.querySelector("#download-btn")
const PresetsC = document.querySelector(".presets")
let file = null;
let image = null;


// Dom Manipulation--------------------

// function to create an element in html to show filters on right side with the dynamic values--------------

function createFilterElement(name, unit = "%", value, min, max){

    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input", (event)=> {
        filters[name].value = input.value
        applyFilters()
    })

    return div
};


function createFilter(){
    Object.keys(filters).forEach(key => {
    
    const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
    
    filtersContainer.appendChild(filterElement)
})
}
createFilter()

// Yo show the Image preview when we select it---------------

imgInput.addEventListener("change", (event) => {
    file = event.target.files[0]
    const imgPlcholder = document.querySelector(".placeholder")
    imageCanvas.style.display = "block"
    imgPlcholder.style.display = "none"
    
    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {
        image = img
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img, 0, 0,)
    }
})


function applyFilters (){
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)
    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-Rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `.trim()
    canvasCtx.drawImage(image, 0 ,0)
}


reSet.addEventListener("click", ()=>{
    filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    // exposure: {
    //     value: 100,
    //     min: 0,
    //     max: 200,
    //     unit: "%"
    // },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
}
applyFilters()
filtersContainer.innerHTML = ""
createFilter()
})

DownLoad.addEventListener("click", ()=> {
    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})


const presets = {
    classy: {
        brightness: 105,
        contrast: 110,
        saturation: 90,
        hueRotation: 0,
        blur: 0,
        grayscale: 5,
        sepia: 10,
        invert: 0
    },

    vintage: {
        brightness: 95,
        contrast: 110,
        saturation: 80,
        hueRotation: -10,
        blur: 1,
        grayscale: 15,
        sepia: 35,
        invert: 0
    },

    cool: {
        brightness: 100,
        contrast: 105,
        saturation: 110,
        hueRotation: 200,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        invert: 0
    },

    // warm: {
    //     brightness: 105,
    //     contrast: 105,
    //     saturation: 115,
    //     hueRotation: 20,
    //     blur: 0,
    //     grayscale: 0,
    //     sepia: 15,
    //     invert: 0
    // },

    bold: {
        brightness: 100,
        contrast: 130,
        saturation: 140,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        invert: 0
    },

    dramatic: {
        brightness: 90,
        contrast: 140,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        grayscale: 20,
        sepia: 0,
        invert: 0
    },
    cinematic: {
    brightness: 95,
    contrast: 135,
    saturation: 110,
    hueRotation: -15,
    blur: 0,
    grayscale: 10,
    sepia: 5,
    invert: 0
},

softFade: {
    brightness: 108,
    contrast: 90,
    saturation: 85,
    hueRotation: 0,
    blur: 1,
    grayscale: 5,
    sepia: 8,
    invert: 0
}

};

Object.keys(presets).forEach(presetName => {
const presetButton = document.createElement("button")
presetButton.classList.add("btn")
presetButton.innerText = presetName
PresetsC.appendChild(presetButton)

presetButton.addEventListener('click',()=>{
    const preset = presets[presetName]
    
    Object.keys(preset).forEach(filterName => {
        filters[filterName].value = preset[filterName]
    })
    applyFilters()

    filtersContainer.innerHTML = ""
    createFilter()
})
})

