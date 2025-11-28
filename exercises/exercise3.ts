import { describe, expect, test } from 'vitest';

describe('Exercise 3', () => {
  // This second exercise will focus on contacting an external API to get some information.
  // The api you'll have to call is "https://fakestoreapi.com/"
  // The tests can be ran using the command "yarn test:ex3".

  test('Get amount of order by products', async () => {
    // Task 7: Create a function which will return for a given product name, the amount of ordered items.
    // The function should return the amount of ordered items by the users.

    const getAmountOfOrderedProduct = async (
      productName: string,
    ): Promise<number> => 0;

    expect(
      await getAmountOfOrderedProduct(
        'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      ),
    ).toEqual(20);
  });
});
