const BASE_PRICE = 12;
const SIZE_INCREMENT = 5;

const PIZZA_SIZES = {
    1: 'Small',
    2: 'Medium',
    3: 'Large'
};

const VALID_SIZES = Object.keys(PIZZA_SIZES).map(Number);

const calculatePizzaPrice = (size) => {
    return BASE_PRICE + (SIZE_INCREMENT * size);
} 

// 1 = small // 2 = medium // 3 = large;

function initFormHandler() {
    const form = document.getElementById('main-form');
    if(!form){
        console.error('Error: Form with ID "main-form" not found in the DOM ');
        return;
    }
    
    const select = document.getElementById('pizza-size');
    if(!select){
        console.error(`Error: Select element with ID 'pizza-size' not found`);
        return;
    }

    let output = document.getElementById('output');
    if(!output){
        console.error(`Error: Output element with ID 'output', not found.'`);
        return;
    }

    form.addEventListener('submit', (e) =>{
        e.preventDefault();
        // alert(select.value)

        const selectedValue = select.value;

        if(!selectedValue){
            output.textContent = 'Plese select a pizza size.';
            output.className = 'error';
            return;
        }

        const size = Number(selectedValue);

        if(isNaN(size)){
            output.textContent = `Invalid selection. Please choose a valid size`;
            output.className = 'error';
            return;
        }

        if(!VALID_SIZES.includes(size)){
            output.textContent = `Unknown pizza size ${size}. Valid options are : Small (1), Medium (2), Large(3).`;
            output.className = 'error';
            return;
        }

        const price = calculatePizzaPrice(size);

        output.textContent = `Your ${PIZZA_SIZES[size]} pizza costs $${price.toFixed(2)}`;
        output.className = 'success';
    });
}

// Initialize the form handler when the page loads
document.addEventListener('DOMContentLoaded', initFormHandler);
