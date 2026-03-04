import'./styles.css'


function Button ({label, ... rest}) {


    return (
        <button className='button' {... rest}>{label}</button>
    )
}



export default Button
