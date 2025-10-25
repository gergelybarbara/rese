const ResearchersController={
 index: (req, res) =>{
        res.json({
            crud:"read",
            name:"Gergely Barbara, IIE, 2025-10-25",
            success:true})
    },
    store: (req, res) =>{
       res.json({
            crud:"create",
            name:"Gergely Barbara, IIE, 2025-10-25",
            success:true})
    },
    update: (req, res) =>{
        res.json({
            crud:"update",
            name:"Gergely Barbara, IIE, 2025-10-25",
            success:true})
    },
    destroy: (req, res) =>{
        res.json({
            crud:"delete",
            name:"Gergely Barbara, IIE, 2025-10-25",
            success:true})
    }
}
export default ResearchersController