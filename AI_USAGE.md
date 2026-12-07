# AI usage log

## Week 1
- Tool(s): Claude
- What I asked for: Step-by-step guidance through the Week 1 lab (Git setup, Vite project, and the Header, VendorCard, MenuItemCard and Footer components), plus explanations of what each command and piece of code does.
- What I kept, changed or rejected, and why: Kept the component code from the lab sheet. Used a stand-in CSS because I couldn't find campuseats-starter.css on iTa'LeeM. Renamed FooterCard.jsx to Footer.jsx so it matches the import in App.jsx.
- One thing the AI got wrong and how I fixed it: My first git commit ran in C:\reactdev instead of C:\reactdev\campuseats, so it tracked my other projects too. I deleted the .git folder there and redid git init inside campuseats.

## Week 2
- Tool(s): Claude
- What I asked for: Moving the menu data into vendors.js, passing it down with props, using map() to make the cards, switching vendors with useState, and the cart badge.
- What I kept, changed or rejected, and why: I kept the component code and put my own restaurant and dishes in vendors.js. I didn't use cart.push() because React wouldn't redraw the badge. I used a new array instead.
- One thing the AI got wrong and how I fixed it: The badge didn't go up when I clicked Add to cart. The code was actually fine, the browser preview was just stale. A hard refresh (Ctrl+Shift+R) in the normal browser fixed it.

## Week 3
- Tool(s): Claude
- What I asked for: Step-by-step help with the Week 3 lab. Moving the vendors into public/api/vendors.json and fetching them with useEffect (loading, error and Try again), a real cart with quantities and a derived total, the checkout form with validation, and my personal feature (filter menu by category). I also asked it to explain things I didn't get, like controlled inputs and why the total isn't stored in state.
- What I kept, changed or rejected, and why:  I used my own three vendors in vendors.json instead of taking shops from classmates. I changed MenuItemCard to use item.available === false so items still work without an available field. I kept the total and the filtered menu as derived values instead of putting them in state.


## Week 4
- Tool(s): Claude
- What I asked for: Turning the app into pages with React Router (layout, vendor page, cart, orders and a 404). I also asked for my personal feature, putting the category filter in the URL with useSearchParams. I asked it to explain things I didn't get, like Context and why the URL can hold state.
- What I kept, changed or rejected, and why: I kept the lab's file structure (hooks, context and pages folders). I used my own three vendors in vendors.json. 

## Week 5
- Tool(s): Claude
- What I asked for: Step-by-step help with the Week 5 lab. Connecting CampusEats to my Firebase project with .env.local, AuthProvider and useAuth, the login and register pages with Google sign-in and friendly error messages, protecting the cart and orders with ProtectedRoute, and my personal feature (remember each user's chosen category). I also asked it to explain things I didn't get, like why the cart and orders redirect to login.
- What I kept, changed or rejected, and why: I kept the lab's file structure and code. I removed the test console.log from main.jsx after checking the project ID. I changed the category filter from the URL to useLocalStorage with the key ce-category-<uid>, and guests are not saved.
- One thing the AI got wrong and how I fixed it: The Header's Log out ran logout() and then navigate('/'), so logging out from the Cart page sent me to the login page, because ProtectedRoute redirected first. I fixed it by calling navigate('/') before logout().

## Week 6
- Tool(s): Claude
- What I asked for: Creating the Firestore database, the services layer and seeding my vendors.json data I also asked for my personal feature (filter by category in the Firestore query)
- One thing the AI got wrong and how I fixed it: Claude told me the orders collection did not exist yet, but my app was already showing the orders I had placed. The Firebase console page was just out of date. I refreshed it with F5 and the orders collection appeared.

## Week 7
- Tool(s): Claude
- What I asked for: Help with the Week 7 lab, like setting up user roles, the vendor dashboard, menu and Firestore rules.
- What I kept, changed or rejected, and why: I mostly followed the lab instructions and used the code provided and added some from claude
- One thing the AI got wrong and how I fixed it: Claude first told me to use my admin account for testing, so the test showed allowed instead of denied. We fixed it by using a test student account.
