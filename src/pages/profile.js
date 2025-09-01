import * as React from "react"
import { Link } from "gatsby"

const pageStyles = {
  color: "#232129",
  padding: 96,
  fontFamily: "-apple-system, Roboto, sans-serif, serif",
}

const headingStyles = {
  marginTop: 0,
  marginBottom: 24,
}

const paragraphStyles = {
  marginBottom: 24,
}

const ProfilePage = () => {
  return (
    <main style={pageStyles}>
      <h1 style={headingStyles}>Profile</h1>
      <p style={paragraphStyles}>This is a simple profile page.</p>
      <p><Link to="/">Go back home</Link></p>
    </main>
  )
}

export default ProfilePage

export const Head = () => <title>Profile</title>


