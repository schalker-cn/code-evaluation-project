
export async function MegaMenuWrapper() {
  const categories = await listCategories().catch(() => [])

  return <MegaMenu categories={categories} />
}

export default MegaMenuWrapper
