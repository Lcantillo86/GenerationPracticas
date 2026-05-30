function calcularPropina(total, porcentaje){
 
    let valorPropina = (porcentaje / 100) * total
 
    let totalaPagar = total + valorPropina
 
    return  totalaPagar 
 
}

 
calcularPropina(1000, 20)