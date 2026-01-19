
const EmployeeWrapper = async ({
  employee,
  company,
}: {
  employee: QueryEmployee
  company: QueryCompany
}) => {
  const customer = await retrieveCustomer()

  const orders: StoreOrder[] = []

  return (
    <Employee
      employee={employee}
      company={company}
      orders={orders}
      customer={customer}
    />
  )
}

export default EmployeeWrapper
