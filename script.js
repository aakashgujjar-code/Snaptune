const filterContainer = document.querySelector(".filters");
const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
const placeHolder = document.querySelector(".placeholder");
const resetbtn = document.querySelector("#reset");
const downloadButton = document.querySelector("#download");
const presetsContainer = document.querySelector(".presets");
let file = null;
let image = null;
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
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    grayscale: {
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

function createFilterElement(name, unit = "%", value, min, max,) {
    const div = document.createElement("div");
    div.classList.add("filter");
    const input = document.createElement("input");
    input.type = "range";
    input.id = name;
    input.value = value;
    input.min = min;
    input.max = max;

    const p = document.createElement("p");
    p.innerText = name;

    div.appendChild(p);
    div.appendChild(input);

  input.addEventListener("input", (e) => {
        filters[ name ].value = input.value;
        applyFilters();
    });

    return div;

   
}

function createFilters(){
    Object.keys(filters).forEach(key => {
    const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
    filterContainer.appendChild(filterElement);
});
}
createFilters();
imgInput.addEventListener("change", (e) => {
    placeHolder.style.display = "none";
    imageCanvas.style.display = "block";
    const file = e.target.files[0];
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0,)
    }
});

   function applyFilters() {
   
canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

    canvasCtx.filter = `
        brightness(${filters.brightness.value}${filters.brightness.unit})
        contrast(${filters.contrast.value}${filters.contrast.unit})
        saturate(${filters.saturation.value}${filters.saturation.unit})
        hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
        blur(${filters.blur.value}${filters.blur.unit})
        grayscale(${filters.grayscale.value}${filters.grayscale.unit})
        sepia(${filters.sepia.value}${filters.sepia.unit})
        opacity(${filters.opacity.value}${filters.opacity.unit})
        invert(${filters.invert.value}${filters.invert.unit})
    `
    .trim();

    canvasCtx.drawImage(image, 0, 0);
}

resetbtn.addEventListener("click", ()=>{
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
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    grayscale: {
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
applyFilters();
filterContainer.innerHTML = "";
createFilters();
});

downloadButton.addEventListener("click", () => {
    

    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL("image/jpeg");
    link.click();
});

const presets = {
    Normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        sepia: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    Drama: {
        brightness: 105,
        contrast: 140,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        sepia: 5,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    Vintage: {
        brightness: 110,
        contrast: 90,
        saturation: 80,
        hueRotation: -10,
        blur: 1,
        sepia: 35,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    BlackWhite: {
        brightness: 105,
        contrast: 130,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        sepia: 0,
        grayscale: 100,
        opacity: 100,
        invert: 0
    },

    Cinematic: {
        brightness: 95,
        contrast: 135,
        saturation: 110,
        hueRotation: -5,
        blur: 0,
        sepia: 10,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    Warm: {
        brightness: 110,
        contrast: 105,
        saturation: 120,
        hueRotation: 8,
        blur: 0,
        sepia: 15,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    Cool: {
        brightness: 95,
        contrast: 115,
        saturation: 90,
        hueRotation: -10,
        blur: 0,
        sepia: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    Fade: {
        brightness: 115,
        contrast: 85,
        saturation: 70,
        hueRotation: 0,
        blur: 0,
        sepia: 10,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    Horror: {
        brightness: 85,
        contrast: 160,
        saturation: 60,
        hueRotation: 0,
        blur: 1,
        sepia: 0,
        grayscale: 20,
        opacity: 100,
        invert: 0
    },

    Inverted: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        sepia: 0,
        grayscale: 0,
        opacity: 100,
        invert: 100
    }
};

Object.keys(presets).forEach(presetName => {
    const presetButton = document.createElement("button");
    presetButton.classList.add("btn");
    presetButton.innerText = presetName;
    presetsContainer.appendChild(presetButton);

    presetButton.addEventListener("click", () => {
        const preset = presets[presetName];

        Object.keys(preset).forEach(filterName => {
            filters[filterName].value = preset[filterName];
        });

        applyFilters();
        filterContainer.innerHTML = "";
        createFilters();
    });
});
