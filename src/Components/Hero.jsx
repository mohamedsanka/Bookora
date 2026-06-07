const Hero = ({colors}) =>{
    return (
        <section style={{
            width: "min(1120px, 100%)",
            margin: "0 auto",
            padding: "18px clamp(14px, 4vw, 32px) 4px"
        }}>
        <div>
    <h4 style={{
  fontFamily: 'Poppins' 
,
fontSize: "clamp(1.15rem, 3vw, 1.6rem)", fontWeight:"100",
lineHeight: 1.35,
    color: colors.text}}>A sanctuary for the intellectual &
        <span style={{fontWeight:"bold", color: colors.text}}> Curious</span></h4>
</div>
    <p style={{
        color: colors.text,
        maxWidth: "620px",
        marginTop: "10px",
        marginBottom: "20px",
        lineHeight: 1.6,
        letterSpacing: '0.03em'
    }}>
   Bookora is a curated small bookstore for free books.
    </p>
   
    
</section>
    )
}


export default Hero
