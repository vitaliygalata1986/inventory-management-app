# Inventory App Requirements

## Order

An order represents a group of products received together.

Fields:

- id
- title
- description
- createdAt
- updatedAt

Rules:

- One order can contain many products.
- An order total is calculated from its products.
- Product count is calculated from its products.
- Deleting an order deletes its products after confirmation.

## Product

A product represents one physical inventory item.

Fields:

- id
- orderId
- productTypeId
- specificationId
- serialNumber
- title
- photo
- condition
- status
- warrantyStart
- warrantyEnd
- createdAt
- updatedAt

Rules:

- Every product belongs to one order.
- A serial number must be unique.
- A product can have prices in multiple currencies.
- Warranty end cannot be earlier than warranty start.

## Product condition

- new
- used

## Product status

- available
- inUse
- inRepair
- writtenOff

## Currency

Initial currencies:

- USD
- UAH
