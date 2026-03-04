import'./input.css'

function Input ({name, label, error, type, ... rest}) {

    // const name = atributos.name 
    // const label = atributos.label
    // const error = atributos.error
    // const type = atributos.type

    // const {name, label, error, type} = atributos

    return (
        <div className='Label'>
            <label htmlFor={name}>{label}</label>
            <input type={type} name={name} {... rest} />
            <span className='error'>{error}</span>
        </div>
    )

}

export default Input