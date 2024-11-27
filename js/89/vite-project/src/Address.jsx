export default function Address(properties) {
    const { street, city, state, zip } = properties;
    
    return (<h4>Street:{street},
        City:{city},
        State:{state},
        Zip:{zip}</h4>);
}