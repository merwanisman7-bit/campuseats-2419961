# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Imperative is where I write every step myself like create the element put it here change the text declarative is where I just describe what the page should look like and React works out the steps

2. Why must a component name start with a capital letter?

React uses the capital letter to tell my components like <Header /> apart from normal HTML tags like <header if it was lowercase React would treat it as plain HTML.

3. What does a fragment <>...</> do, and why not just use a <div>?

A component can only return one element so the fragment wraps everything together unlike a div it doesn't add an extra element to the page so it won't mess up the layout

4. Name one benefit of splitting the UI into small components.

I can reuse them for example MenuItemCard can be used for every dish instead of copying the same code again and again

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

When I click Place order, `handleSubmit` in `CheckoutForm` checks the form and calls `onPlaceOrder`. This runs `handlePlaceOrder` in `CartPage`, which calls `placeOrders`. `placeOrders` splits the cart by shop and saves one order per shop in Firestore in a single batch (`writeBatch` and `batch.commit()`). After that, `handlePlaceOrder` clears the cart and takes me to the Orders page. The `useMyOrders` hook is listening for my orders with `onSnapshot`. When the new orders are added, the listener runs and calls `setOrders`, so the page updates. I never call `setOrders` myself after placing the order because the `onSnapshot` listener calls it every time the data in Firestore changes.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?

The `orders` collection is at the top level because a student's cart can have items from different shops, and each shop gets its own order, so a top-level collection makes it easier to get all my orders in one query. Using `studentUid`, the app can find all orders belonging to a student. We also save `vendorName`, item `name` and `price` because we want to keep the original details of the order. For example, if a shop changes its prices later, my old order will still show the price I paid. It also makes things easier because we don't need to fetch the shop and menu details again.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

My personal feature is filter by category. The data is stored in `vendors/{vendorId}/menu/{itemId}` under the `category` field. I used this line in `src/services/vendors.js` inside `subscribeToMenu`:

```js
const q = category === 'All' ? menuRef : query(menuRef, where('category', '==', category))
```

If I select "All", it shows all menu items. If I select another category, it only shows items from that category. The filtering is done by Firestore in the query, not in React.
