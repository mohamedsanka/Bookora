const Footer = ({ colors }) => {
    return (
        <footer
            style={{
                borderTop: `1px solid ${colors.border}`,
                padding: "40px 20px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
            }}
        >
            <h2
                style={{
                    margin: 0,
                    color: colors.text,
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 400,
                    fontSize: "28px",
                    textAlign: "center",
                }}
            >
                Bookora
            </h2>

            <p
                style={{
                    color: "grey",
                    textAlign: "center",
                    margin: 0,
                    fontSize: "14px",
                    fontFamily: "Poppins, sans-serif",
                }}
            >
                &copy;2026 All rights reserved
            </p>
        </footer>
    )
}

export default Footer
