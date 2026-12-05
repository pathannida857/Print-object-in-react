

const College=(props)=>{
    console.log(props);
    return(
        <>
        <h1>wellcom to college</h1>
        <h2>college:{props.nm}</h2>
        <h2>my fees:{props.fs}</h2>
        <h2>my city:{props.city}</h2>
        </>
    )
}

export default College;