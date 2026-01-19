

type CartDrawerProps = {
  customer: B2BCustomer | null
  freeShippingPrices: StoreFreeShippingPrice[]
}

const CartDrawer = ({
  customer,
  freeShippingPrices,
  ...props
}: CartDrawerProps) => {

  const { cart } = useCart()

  const items = cart?.items || []

  const totalItems =
    items?.reduce((acc, item) => {
      return acc + item.quantity
    }, 0) || 0

  const subtotal = useMemo(() => cart?.item_subtotal ?? 0, [cart])

  return (
    <>
      <div
        className="
          relative inline-flex w-fit items-center justify-center
          overflow-hidden
          txt-compact-small-plus
          gap-x-1.5
          px-3 py-1.5
          rounded-full
          cursor-pointer
          transition-colors
          hover:bg-neutral-100
        "
      >
        <ShoppingBag />

        <span className="text-sm font-normal hidden small:inline-block">
          {cart && items && items.length > 0
            ? convertToLocale({
                amount: subtotal,
                currency_code: cart.currency_code,
              })
            : "Cart"}
        </span>

        <div className="bg-blue-500 text-white text-xs px-1.5 py-px rounded-full">
          {totalItems}
        </div>
      </div>
    </>
  )
}

export default CartDrawer
