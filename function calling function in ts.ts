function calculateFinalPrice(
    pricePerGuest: number,
    guests: number,
    discountPercentage: number ): number 
{

    const basePrice = calculateBasePrice(
        pricePerGuest,
        guests  );

    const discount = calculateDiscount(
        basePrice,
        discountPercentage );

    return basePrice - discount;
}