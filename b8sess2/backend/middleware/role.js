const authorize= (rolesAllowed = [])=>{
    console.log('rolesAllowed:', typeof rolesAllowed, rolesAllowed);
    console.log('type of rolesAllowed:', "🧸");
    if(typeof rolesAllowed === 'string') rolesAllowed=[rolesAllowed]; //admin

    return(req,res,next)=>{
        if(!req.user) res.status(401).json({message: 'not authenticated'})
        if(!rolesAllowed.length) return next();

        if(!rolesAllowed.includes(req.user.role)){
            return res.status(403).json({message: 'Forbidden - insufficient role'});
        }

        next();        
    }
}

module.exports = authorize;