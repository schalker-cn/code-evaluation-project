
const Layout: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  return (
    <div>
      <NavigationHeader />
      <main className="relative">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
