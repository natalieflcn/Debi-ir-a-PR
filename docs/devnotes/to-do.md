# To Do List

## Week: April 14 – April 17

### Goals

- [x] Outline thought processes in devnotes
  - [x] (roadmap.md) Draft high-level roadmap for project
  - [x] (devnotes.md) Draft intended features and React concepts to implement into project

- [~] Complete Resources Page
  - [~] Decide how to improve UI/UX of current panel system of information
    - [ ] Design Idea?: Add a lizard crawling around sidebar
    - [ ] Design Idea?: Add ants crawling around panels
  - [x] Tighten up content on Resources page
  - [x] Replace LoadingFrame component with React Lite YouTube Embed library
  - [x] Smooth out opening/closing animation of panels
  - [x] External links should open in a separate page
  - [x] Add content to 'Brush Up on Your Spanish'
    - [x] Create Table reusable component
    - [x] Create content and draft ten Puerto Rican slang words/phrases
  - [x] If a panel is open, the panel heading should be highlighted as well

## Week: April 21 – April 27

### Goals

- [~] Refactor current codebase
  - [x] Revise file structure into feature-driven approach
  - [x] Convert static data from JSX into pure JSON and extract into separate JS files
    - [x] About page
    - [x] Resources page
  - [~] Extract all styling decisions from React components
    - [x] Note: Abstract Link styles into Button
  - [x] Extract font declarations into typography.css
  - [x] Extract animations into animations.css

### Additional Notes

- Use styles/themes folder for color palettes, spacing scales, typography scales, static configuration
- In the future, create a Theme Context/Provider to control dark/light mode switching, role-based color schemes, dynamic theming

## Week: April 27 – May 6

### Goals

- [x] Organize all styled components
  - [x] Keep styled components in component files for styles that won't get reused OR if style doesn't exceed 50 lines (i.e. layout wrappers)
  - [x] Only have dedicated styled component files for complex files (+40 lines)
  - [x] Adjust themes of styled components via props
  - [x] Export component color palette/styling options into separate themes folder in styles (i.e. styles/themes/resourcesTheme.js)
  - [x] Create variants for reused styles and co-locate them in styled components files
  - [x] Clean up all $css prop pattern in styled components, only expose intentional CSS properties of the component
- [x] Delete unused fonts
- [x] Reassess current color palette, background overlays, and typography hierarchy
- [x] Uninstall unused dependencies (i.e. React Markdown, Rehype Raw)

- [x] Review current UX/UI design and assess what can be improved
  - [x] Fix styling on Panel/Sidebar headings to better emphasize the hierarchy between headings on page

- [x] Add coding portfolio icon to footer

- [~] Implement the rest of the landing site
  - [x] 'How It Works' page
  - [~] 'Home' page

## Week: May 11 – May 15

- [x] Rename files to reflect new user-role names and platform definitions (Explorers, Explorations, Ambassadors, Admin)
- [x] Refactor current React Router implementation into /router folder

- [~] Complete Resources Page
  - [x] Add sound of coquis when hovering over image in 'Donate to Puerto Rican Organizations'
  - [x] Leaves rustling when panel opens on Resources

- [~] Complete current About Page
  - [x] Draft mock-ups for panels
  - Note: Save 'Challenges and Solutions', 'Lessons Learned', and 'The Results' for the end of the project
  - [x] Paper crumbling sound when panel opens on About

- [x] Implement the rest of the landing site
  - [x] 'How It Works' page
    - [x] Refactor Workflow.jsx into sub-components
  - [x] 'Home' page

## Week: May 16 – May 25

- [x] Fix Panel & PanelGroup scrolling implementation
- [ ] Add Tio Tony's audios of saying PR phrases to "Brush Up Your Spanish"
- [~] Make sure the pages of the landing site are responsive for all devices
  - [x] Resources Page
  - [x] About Page
  - [x] How It Works Page
  - [x] Home Page
  - [ ] NOTE: Mobile navigation bar not responding well

- [x] NOTE: Turn off audio for panels while window is resizing

- [~] Create Explorer core static pages
  - [x] Explorer Dashboard page
  - [x] Explorations page
  - [x] Explorations/Exploration page (not yet started)
  - [x] Explorations/Exploration page (started)
  - [x] Explorations/Exploration/Location page

## Week: May 30 - June 7

- [x] Finish Explorer core static pages
  - [x] Profile page
    - [x] Implement Modal Window with changing Informational icons when user hovers over and clicks for more information on user title

- [~] Create Ambassador core static pages
  - [x] Dashboard
    - [ ] UserStats could contain reusable component
  - [~] Explorations
    - [x] ManageExplorations
      - [x] Separate 'View and Edit Exploration' button into two 'View' and 'Edit' buttons
      - [ ] Use useRef to close dropdown menus upon clicking outside of menus
    - [x] CreateExploration
    - [x] Exploration
    - [x] EditExplorationDetails
    - [x] CreateLocation
    - [x] ViewLocation
    - [x] EditExplorationLocationDetails
  - [ ] Users
    - [ ] Manage Explorers
    - [ ] Explorer Details
    - [ ] Edit Explorer Details
  - [ ] Profile
    - [x] Ambassador Profile
    - [ ] Edit Ambassador Profile
- [x] Fix routing for Ambassador pages
- [x] Refactor current BrowserRouter implementation into CreateBrowserRouter
- [x] Create Input reusable component
- [x] Redesign ExplorationCard component to include Input component
- [x] Turn MiniExplorationCard into shared component
- [x] Implement MiniExplorationCard into AmbassadorExplorations page
- [~] Refactor shared components (between Explorers, Ambassador, and Admin) into /shared folders

- [ ] NOTE: Clean up function declarations for React components

## Week: June 7 – June 12

- [~] Explorations
  - [x] Use useRef to close dropdown menus upon clicking outside of menus
  - [x] CreateLocation
  - [x] EditExplorationLocationDetails
  - [x] Users
    - [x] Manage Explorers
    - [x] Explorer Details
  - [x] Profile
    - [x] Ambassador Profile
- [x] Fix routing for Ambassador pages

- [x] Create SuperAdmin core static pages (4-5 new pages)
  - [x] Dashboard
  - [x] Explorations
    - [x] ManageExplorations
    - [x] CreateExploration
    - [x] Exploration
    - [x] CreateLocation
    - [x] ViewLocation
  - [x] Users
    - [x] User Details
    - [x] Manage Users
  - [x] Profile
    - [x] Admin Profile

- [x] Create other pages
  - [x] Login page
  - [x] Sign-up page
    - [x] Explorer Signup
    - [x] Ambassador Signup
  - [x] Page 404 Not Found
  - [x] Error page

## Week: June 15 – June 19

- [~] Polish front-end framework
  - [x] Need to change navItem hover/active colors for Ambassador/Admin theme
  - [x] Add editing capability with useState on Profile components (i.e. email, password)
  - [x] Link buttons to navigate between pages
    - [x] Landing pages
    - [x] Explorer pages
    - [x] Ambassador pages
    - [x] Admin pages
  - [x] Change Login/Logout text based on logged-in user
  - [x] How to select avatar for profile
  - [x] Add "BACK" buttons to Explorations, Users pages
  - [x] Create ability to add TAGS to Explorations and Locations
  - [x] Edit sorting dropdown for ManageExplorers and ManageUsers
  - [x] Create a DeleteAccount modal window for when users want to delete their account
  - [x] Create auth-aware navigation shell to render background/layout based on (fake) user type
  - [x] Add all cities to City dropdown
  - [x] Location form in modal window?
  - [x] Change Logo shortcut based on user role
  - [x] Open badge collection via modal window in Explorer dashboard, instead of redirecting to Profile

## Week: June 22 – June 26

- [~] Polish front-end framework
  - [x] Define Profile info descriptions
    - [x] Explorer Info Titles
  - [x] Add functionality to Sorting dropdown
  - [x] Add functionality to Filter dropdown
  - [x] Implement pagination feature
  - [x] Need to add functionality to Edit/Delete (Locations) buttons on Create/Edit Exploration form
  - [x] Wire up Error, PageNotFound page buttons
  - [x] Add LocationTagBuilder to Create/Edit Location form
  - [x] Add Bubbles background to Error and PageNotFound page
  - [x] All inputs in forms should be controlled (validated client-side, show appropriate UI feedback)
    - [x] Make sure all inputs are controlled with state
      - [x] Configure Locations in Create/Edit Exploration later (NOTE: After decoupling false data from component props)
    - [x] Validate each form field before form is allowed to submit
    - [x] Error messages display per field when validation fails
    - [x] Display feedback in the UI
          ~~- [ ] Disabled submit button until entire form is completed~~
    - [x] Email format validated on login/signup/profile forms
    - [x] Password strength validated on signup/profile forms
    - [x] Add confirm password form field to signup/profile forms
    - [x] Form method attributes point to correct REST endpoints
  - [x] LocationBuilder/CurrentLocations should remove locations from list with "Delete" button
  - [x] Editing forms should prepopulate themselves with existing data
    - [x] Edit Location
    - [x] Edit Exploration

  ## Week: June 29 – July 2
  - [x] Prepare components to accept external data, instead of relying on internal, hard-coded false data
    - [x] All fake data shapes match MongoDB schema field names
    - [x] Determine data structure for progress objects
    - [x] Every action and loader in router has placeholder
    - [x] Decouple false data from dashboard components and rely entirely on loaded data
    - [x] Components use useLoaderData pattern instead of importing fake data directly
  - [x] Refine routing and navigation
    - [x] Create logic for ProtectedRoute
    - [x] Should be no literal strings ":explorationId" in RouterLinks, all dynamic segments should use real values and ids
  - [x] Images have fallback/placeholder when src is missing
  - [x] Render exploration tags from the data, instead of hard-coded data

## Week: July 6 – July 11

- [x] Explorer Tweaks
  - [x] Implement progress bar on Explorer components
  - [x] Move ExplorationLocation related components to /locations folder
  - [x] Implement Featured Explorations behavior
  - [x] Remove LOC\_\_# and replace with numerals on Exploration Card location items
  - [x] Render locations from Exploration details and whether the Explorer has visited them or not
  - [x] Render tags on ExplorationCard and ExplorationLocationCard from data, not hard-coded data
  - [x] Add badges to Badge Collection on Explorer Dashboard
  - [x] Open modal window upon click of badges from profile to display badge description

- [~] Ambassador/Admin Tweaks
  - [x] Make sure locations for Explorations are dynamically rendered for Ambassadors and Admins too
  - [x] Hyperlink tours in Tables to explorationIds
  - [x] Make sure users in Tables are hyperlinked to userIds
  - [x] Dynamically render "Created By" and "Last Updated" metadata on Exploration Card for Ambassadors/Admin
  - [x] Make featured flag its own feature, differentiated from the tags
  - [x] Create new toggle for Ambassadors and Admins to filter and search for featured explorations
  - [x] Filter for explorations created by 'user' for Ambassador & Admin roles

- [x] FIX: Error pages render outside of layout
- [x] BUG: CreateLocation page crashing

## Week: July 31 – August 5

- [x] Define badges objects
- [x] Display badge on Exploration page (locked/unlocked for explorers, unlocked for ambassadors/admins)
- [x] Define how ambassadors/admins upload badge information in CreateExploration form
- [x] BUG: Make sure Exploration name is defined first, before being allowed to add new locations to CreateExploration form
- [ ] Make website responsive
  - [x] Fix main content overflowing and bleeding past nav bar

## Week: August 10 - August 13

- [~] Make website responsive
  - [~] Explorer pages
    - [x] Exploration page
    - [x] Location page
  - [x] Ambassador pages
  - [x] Admin pages

## Week: August 20 – August 28

- [~] Refresh on Node.js, Express, MongoDB
  - [x] Node.js
    - [x] Modules
    - [x] Environment variables
    - [x] Callback functions
  - [x] Express
    - [x] Server setup
    - [x] Routing
    - [x] Request/Response cycle
    - [x] Controller pattern structure
  - [x] MongoDB
    - [x] Database -> Collections -> Documents hierachy
    - [x] Setup MongoDB Atlas cluster
  - [~] Mongoose
    - [x] Schemas & Models
    - [x] CRUD operations
    - [~] Validation and relationships
  - Application: Build one real-world slice
    - [x] Define one schema/model
    - [x] Write POST route
    - [x] Write GET route
    - [x] Test both routes in Postman
  - DiaPR: In practice
    - [~] Define schemas and create models
      - [x] Explorations
      - [x] Locations
      - [x] Badges
      - [x] Users
      - [-] UserHistories
        - [x] EarnedBadges
        - [x] ExplorationProgress
        - [x] Visit
  - [ ] Create refined development data
    - [ ] Badge data

## Week: August 31 – September 4

- [~] Create refined development data
  - [x] (Five) Exploration data
  - [x] Location data
  - [x] (Five) Users data
    - [x] (Two) Explorer data points
      - [ ] EarnedBadges data points
      - [ ] ExplorationProgress data points
      - [ ] Visit data points
    - [x] (Two) Ambassador data points
    - [x] (One) Admin data point

- [x] Add way to define type and threshold during badge creation
- [x] Refine how addresses (and potentially coordinates) get stored for creating Locations
- [x] Need to align all userType definitions in front-end to reflect 'role' instead
- [x] Change 'startingCity' field of Exploration to 'city/cities' to properly represent multi-city explorations
  - [x] [x] CreateExploration
  - [x] [x] ManageExplorations
  - [x] ExplorationCard
  - [x] ExplorationMiniCard
  - [x] Explorations
- [x] Revised Exploration Tag and Location Tag options
  - [x] Explorations
    - Culture, History, Art, Music, Architecture, Heritage, Artist, Food, Nightlife, Shopping, Nature, Entertainment, Adventure, Outdoors, Sightseeing, Photography, Relaxation, Family-Friendly, Romantic, Local-Favorites
  - [x] Locations
    - Restaurant, Bar, Cafe, Bakery, Food-Truck, Beach, Park, Landscape, Waterfall, Forest, Mountain, River, Landmark, Historical-Site, Museum, Monumet, Church, Castle, Plaza, Club, Concert, Theater, Gallery, Market, Shopping, Boutique
  - [x] Revise Explorer Dashboard Table
    - Culture: Culture, History, Artist, Heritage,
    - Art: Art, Music, Architecture, Photography,
    - Nature: Nature, Outdoors, Sightseeing, Relaxation, Hiking, Trail
    - Entertainment: Nightlife, Shopping, Entertainment, Adventure, Billiards
    - Food: Food
    - Other: Family-Friendly, Romantic, Local-Favorites
  - [x] Revise Exploration Filter Options
    - Culture, Art, Nature, Entertainment, Food, Other
- [x] Import dev-data into MongoDB database
  - [x] Create script to import Explorations and Locations
    - [x] Import all locations FIRST (locations will be assigned \_id property in MongoDB)
    - [x] Write script to update all explorations with MongoDB internal \_id field into the locations field of Exploration documents (use .find() to track locations with locationIds and replace with \_id)
    - [x] Import all explorations
- [~] Implement filtering for backend API
  - [ ] Filter by tags
  - [x] Filter by featured status
  - [x] Sort by name, number of stops
  - [x] Implement limiting fields
  - [x] Implement pagination
  - [x] Refactor API into module

## Week: September 5 – September 14

- [~] Continue refreshing yourself on MongoDB, Express, Node.js
  - [x] MongoDB and Mongoose basics
    - [x] Setup routing and API for explorations and locations
    - [~] Turn numStops into virtual property
    - [x] Polish validators in schemas
    - [x] Create pre-save hook to automatically create explorationId and locationId out of object names
  - [x] Error Handling in Express
    - [x] Create global error handling middleware
    - [x] Refactor error handling in route handlers
    - [x] Create catchAsync wrapper and wrap route handlers
    - [x] Distinguish between development error handling and production error handling
    - [x] Handle different errors
      - [x] 404 Not Found Errors
      - [x] CastError
      - [x] DuplicateKey Error
      - [x] ValidationError
      - [x] Unhandled rejected promises
      - [x] Uncaught exceptions

  - [x] Authentication, Authorization, and Security
    - [x] Implement Users data, routing, and API
  - [~] Modelling Data and Advanced Mongoose
    - [x] Redesign data structures for project
      - [x] Locations embedded in Explorations
      - [x] Visits embedded in explorationProgress
      - [x] EarnedBadges parent-reference user, badges
      - [x] Virtually populate explorer/ambassador/admin-specific fields onto User schema
    - [~] Implement badges, earnedBadges, explorationProgress, visit data, routing, and API

## Week: September 15 – September 22

- [x] Modelling Data and Advanced Mongoose
  - [x] Test userSchema populateUserRole instance method
  - [x] Populate Badge information on Exploration
  - [x] Create ExplorationProgress data point, test nested routes
  - [x] Create handler factory functions
    - [x] Explorations
    - [x] Badges
    - [x] Users
    - [x] Exploration Progress
  - [x] Implement remaining routers, nested routes, controllers, and data points
        ~~- [ ] Badges~~
        ~~- [ ] BadgeCollection~~
    - [x] ExplorationProgress
  - [~] Import development data
  - [x] Add indexes for data
    - [x] Implement one-exploration/one-user per ExplorationProgress with compound unique index
  - [x] Refine CreateExploration controller function
        ~~- [ ] Determine how to create Locations while Exploration document is still being created~~
        ~~- [ ] Determine how to validate Badge data against Badge schema~~
    - [x] Limit fields returned for /getAllExplorations
    - [x] Implement filtering by tags for /getAllExplorations
  - [x] Refine authentication and authorization through app routes
  - [x] NOTE: Change importing style of constants.js and helpers.js to CommonJS styles instead of ES6
- [x] Replace exploration_id with slug for exploration routes

- [~] **PHASE 4:** Connect Front-end to Back-end
  - [~] Create API service layer in client-side
    - [x] Store back-end URL in env variable
    - [x] Set up CORS on the back-end
    - [~] Start with authRoutes (/login, /signup)
      - [x] /signup/explorer
      - [x] /signup/ambassador
      - [x] /login
      - [x] /me
    - [~] Make fetch API calls to endpoints
    - [~] Handle loading and errors in client
    - [~] Connect remaining routes
      - [~] Explorations
        - [x] GET /explorations
        - [x] GET /explorations/summary
        - [x] GET /explorations/:explorationId
          - [x] Rendering Exploration/Location
          - [x] Rendering Edit-Exploration
          - [x] Rendering Edit-Exploration-Location
        - [x] POST /explorations
          - [x] Rendering Create-Exploration
        - [x] PATCH /explorations/:explorationId
          - [x] Edit Exploration
          - [x] Edit Exploration Location

- [~] FRONT-END TWEAKS
  - [x] Need to render form errors when user is attempting to sign up with existing email
  - [x] After signing up user, user should be redirected to Explorations
  - [x] After logging in user, user should be redirected to Dashboard
  - [x] Add JWT token to cookies on the front-end
  - [x] Shouldn't be able to sign up with existing email
  - [x] Apply back-end validator rule to front-end too
    - [x] Create/Edit Exploration
    - [x] Create/Edit Location
  - [x] No matter how small the description is, the exploration mini card buttons should be formatted on the bottom
  - [x] Fix formatting exploration mini card issue. Text and content should wrap around, not stretch out the card.
  - [x] Remove Exploration Name validator on LocationBuilder of CreateExploration Form
  - [x] Remove Exploration Name field from Location Form (when creating explorations)
  - [x] Derived location tags should not be displayed on Exploration page
  - [x] Add zipcode regex validator
  - [x] Set ten location limit on explorations client-side
  - [x] BUG: LocationCard doesn't properly display Exploration name (i.e. should display "Back to Toa Alta Tour)
  - [x] Revise front-end Badge implementation (CreateBadge form)
  - [x] Note: If location is edited from /locations page, update the updatedBy on exploration document

  ## Week: September 24 - October 1

- [~] **PHASE 4:** Connect Front-end to Back-end
  - [~] Create API service layer in client-side
    - [~] Start with authRoutes (/login, /signup)
      - [x] /logout
      - [ ] /forgotPassword
      - [ ] /resetForgottenPassword
      - [x] /updateMyPassword

    - [x] Connect remaining routes
      - [x] Explorations
        - [x] DELETE /explorations/:explorationId
        - [x] DELETE /explorations/:explorationId/locations/:locationId
      - [x] Users
        - [x] GET
          - [x] Admin POV
          - [x] Ambassador POV
        - [x] GET /users/:userId
        - [x] PATCH /users/:userId
          - [x] /updateMe
          - [x] /updateUser
          - [x] /updateUserPassword
        - [x] DELETE /users/:userId
        - [x] DELETE /me

      - [~] ExplorationProgress
        - [ ] GET /admin-exploration-progress **(save this implementation for admin dashboard analytics stage)**
        - [x] GET /exploration-progress
        - [ ] GET /users/:explorationId/user-exploration-progress **(save this implementation for explorer dashboard analytics stage)**
        - [x] POST /explorations/:explorationId/exploration-progress
        - [x] POST /explorations/:explorationId/exploration-progress/locations/:locationId
        - [x] DELETE /explorations/:explorationId/exploration-progress
        - [x] DELETE /explorations/:explorationId/exploration-progress/:locationId

- [~] FRONT-END TWEAKS
  - [~] Connecting front-end to back-end
    - [x] When logging in with incorrect password, error message should display on the front-end.
    - [x] Add ability for ambassadors/admins to delete resources
      - [x] Delete explorations
      - [x] Delete locations
      - [x] Delete users
    - [x] Make "Date Joined" the default filter for Users

  - [~] Other Tasks (For the future)
    - [x] Fix default filters for Exploration Filters (date sorted is returning alphabetical)
    - [x] Note: When refreshing from an /unauthorized page, it should retry the original link, not /unauthorized
    - [~] Implement loading spinners throughout the app
      - [x] useNavigation in layout components
        - [x] Mini spinners in Explorer - Exploration Card
        - [x] Mini spinners in Explorer - Exploration Location Card
        - [x] Mini spinners in Admin - Exploration Card
        - [x] Mini spinners in Admin - Exploration Location Card
    - [x] Add indicators that an exploration is IN_PROGRESS or COMPLETED on ExplorationMiniCards
    - [x] Hide password in input fields when not active on /signup and /login page
    - [x] BUG: Links broken when viewing users from /ambassador/users
    - [x] Rename CreateLocation to EditLocation and remove create conditional
    - [x] Implement React Query/TanStack Query to manage ExplorationProgress for Explorers

- [~] Refactor project
  - [x] Refactor CreateExploration pages into one reusable component
  - [x] Refactor EditLocation and LocationForm components into one reusable component

## Week: October 1 - October 9

- [~] **PHASE 4:** Connect Front-end to Back-end
  - [x] Finish API service layer in client-side
    - [x] /forgotPassword
    - [x] /resetForgottenPassword
    - [x] Utilize /getMe in profileLoader instead of useAuth hook in React profile components

- [~] FRONT-END TWEAKS
  - [x] Utilize React Query and DeleteConfirmationModal in EndExplorationProgress workflow
  - [x] "/" should always return to dashboard for logged in users
  - [x] Create way for users to edit their name
  - [x] Create document middleware that calculates number of explorations completed and changes user title
  - [x] Implement way for users to end Exploration

- [x] Refactor project
  - [x] Refactor modal windows into reusable deleteConfirmation component
  - [x] Refactor forms with React Form Hook

- [~] Other Tasks (For the future)
  - [~] BUG: Need to prevent locations in the same exploration from having the same name
    - [~] Front-end validation
    - [x] Back-end validation
  - [x] Need to implement List view of Explorations and Users for Admins
  - [x] Location name should wrap around in CurrentLocations, not stretch past container
  - [x] Logo has incorrect hyperlink
  - [x] Create tool-tip texts for Admin toggle buttons on ManageExplorations
  - [x] BUG: Error pages breaks out of user-based layout and uses guest layout
    - [x] PageNotFound
    - [x] RouteError
    - [?] ErrorFallback
    - [x] Unauthorized
  - [x] BUG: Pagination buttons displaying for featured (<9) explorations
  - [x] Need to determine why Explorer titles are being changed from Baby Turista to Explorer
  - [x] Add functionality to search inputs
    - [x] Explorations
    - [x] Users
  - [x] TODO: Create more pages
    - [x] Implement 'Forgot Password?' in login screen
    - [x] Create Forgot Password page
    - [x] Create Reset Password page

- [~] **PHASE 6:** Advanced Features
  - [~] Google Maps API to render locations
    - [x] Geocoding API
      - [x] Admin/Ambassador enters street, city, zipcode
      - [x] Server validates address data and sends back coordinates
    - [~] Google Maps API
      - [x] Generate Map Marker
        - [x] Generate Map Marker form button
        - [x] GeocodeService runs silently, retrieves coordinates for marker (if no pin found, show general San Juan area)
        - [x] Allows users to adjust marker
      - [x] Editing Map Marker
        - [x] Leave button that allows users to auto-generate new address
        - [x] If no, the original coordinates stay the same
        - [x] If yes, re-validate address and create a map with geocoded coordinates

## Week: October 10 - October 18

- [~] Trivial Tasks
  - [x] Use React-Material UI to create slideshow for images
  - [x] Note: Map all location images into Exploration images

- [~] **PHASE 6:** Advanced Features
  - [x] Google Maps API to render locations
    - [x] Google Maps API
      - [x] Render Map Marker for Location
        - [x] Save confirmed lat/lng in database
        - [x] Frontend reads stored coordinates
        - [x] Displays the pin on a map
      - [x] Rendering Map Markers for Exploration

  - [x] Image Uploads (Cloudinary)
    - [x] User uploading their own profile picture
    - [x] Admin/Ambassador editing user profile picture
    - [x] Uploading exploration photos
    - [x] Uploading location photos
    - [~] BUG: Handle errors while uploading images

  - [~] Create real data
    - [~] Explorations
    - [~] Locations
    - [x] Sample explorers completing explorations, simulating real exploration progress

  - [x] Aggregating Data for Dashboard Analytics
    - Requirements Before Testing
      - [x] Explorer
        - [x] # Locations completed this week
        - [x] # Locations completed this month
        - [x] # Locations completed this year
        - [x] Link ExplorationCarousel Buttons to Exploration Pages
        - [x] Hyperlink explorations and locations to respective pages in admin/ambassador UI
      - [x] Ambassador/Admin
        - [x] Top Ambassadors: # of Explorations Created
        - [x] Top Explorers: # of Explorations Started
        - [x] Top Explorers: # of Explorations Completed
        - [x] # of Monthly Explorers (active this month)
        - [x] # of Weekly Explorers (active this week)
        - [x] # of Total Explorations
        - [x] # of Explorations Completed
        - [x] Top Explorations: # of Explorers Started
        - [x] Top Explorations: # of Exploreres Completed
        - [x] # of Total Locations
        - [x] # of Locations Completed
        - [x] Top Locations: # of Explorers Completed
      - [x] NOTE: Organize Featured Explorations and Current Explorations into Carousels on Explorer Dashboard
  - [x] Automated Emails
    - [x] Welcome
    - [x] Password Reset
  - [x] Reinforce mobile responsiveness
    - [x] Landing page
      - [x] Home
      - [x] How It Works
      - [x] About
      - [x] Resources
      - [x] Login
      - [x] Signup/Explorer
      - [x] Signup/Ambassador
      - [x] Forgot Password
      - [x] Reset Password
    - [x] Errors
      - [x] Page Not Found
      - [x] Render Error Boundary
      - [x] Route Error
      - [x] Unauthorized
    - [x] Explorer POV
      - [x] Dashboard
      - [x] Explorations
      - [x] Exploration page
      - [x] Location page
      - [x] Profile
    - [x] Ambassador POV
      - [x] Dashboard
      - [x] Explorations
      - [x] Create Exploration
      - [x] Exploration page
      - [x] Location page
      - [x] Create Location page
      - [x] Profile
    - [x] Admin POV
      - [x] Dashboard
      - [x] Explorations
      - [x] Create Exploration
      - [x] Exploration page
      - [x] Location page
      - [x] Create Location page
      - [x] Profile
  - [~] Polish all data, complete adding data to explorations
  - [x] Complete Landing Page summaries

## Week: October 19 - October 26

- [~] Add more data to project
  - [~] Explorations
  - [x] Locations
  - [x] Images
  - [x] Badges
- [x] Change how paginated information is fetched from the front-end
  - [x] Explorations
    - [x] Manage Explorations (Admin)
    - [x] Manage Explorations (Ambassador)
    - [x] Explorations
  - [x] Users
    - [x] Manage Users
    - [x] Manage Explorers
  - [x] Fix broken endpoints
    - [x] /explorations/summary?tag=river
    - [x] /explorations/summary?sort=numStops
    - [x] /explorations/summary?featured=true&createdBy=<id>&sort=numStops
- [x] Make sure all badges map properly throughout Badge Collections
- [x] Handle edge case for 'Recent Badge Earned' when no badges are earned
- [x] Fix broken dashboard calculations from paginated server-side info
- [~] Create photos, GIFs, and/or videos for landing pages
  - [ ] User avatars
  - [ ] Home page
  - [ ] How It Works page
  - [ ] About page
  - [~] Badges

## Week: October 27 - November 3

- [~] Add more data to project
  - [x] Descriptions & Taglines
  - [x] Header Images
- [x] Test all Explorer titles
- [x] Choose which explorations are featured
- [x] Check Badge Collection on dashboard

- [ ] Add family's voices to Brush Up Your Spanish TODO 4
  - [ ] TONY: "Qué es la qué hay?"
  - [ ] MIMI: "Buen provecho!"
  - [ ] PAYI: "Vamos a chinchorrear!"
  - [ ] GAEL: "Diantre!"
  - [ ] SAMMI: "En verdad?"
  - [ ] SOFIA: "Bochinche"
  - [ ] FRAN: "Eso es embuste!"
  - [ ] HARRY: "Vamos a janguear!"
  - [ ] ANTHONY: "Hay mucho tapón."
  - [ ] LISI: "Nos vemos ahorita!"
- [x] Create photos, GIFs, and/or videos for landing pages TODO 3
  - [~] User avatars TODO 2
  - [x] Home page
  - [x] How It Works page
  - [x] About page
  - [~] Badges
- [x] FINAL REVIEW of mobile responsiveness TODO 5
  - [x] Will need to fix pagination responsiveness when more pages of data are available
  - [x] Fix Footer line height and link gaps
- [ ] DEPLOY PROJECT TODO 6
  - [ ] Front-end: Netlify
  - [ ] Back-end: Render
    - [x] Deploy server on Render
    - [x] Connect production deployment to MongoDB Atlas
    - [ ] Create cron job to consistently ping website during working hours
- Miscellaneous Tasks
  - [ ] Keep being redirected to Login page before AuthContext can retrieve /me (see if this issue persist during production, may not.)
  - [ ] Redirect users to dashboard when logged-in users try to access /signup or /login
  - [x] Throw error when too many requests
  - [x] Logo as default badge
  - [x] Concho as default avatar
  - [x] Add warning before leaving page if unsaved data
  - [x] Add image validation back to server
  - [x] Revise badge modal
  - [x] Test avatar dashboard uploaded images
  - [x] Fix broken image imports
    - Tech Stack ✅
    - Tree Bark Interior ✅
    - Additional Literature ✅
    - Donate to Puerto Rican Groups ✅
    - End Act 20-22-60 ✅
    - Keep Up with Puerto Rican News ✅
  - [x] Compress Images
    - [x] ui images
      - BlueOverlay (500kb) ✅ ✅
      - PRHeroSection (1MB)
      - PRSun (100kb) ✅ ✅
      - RedOverlay (500kb) ✅ ✅
      - Sand (100kb) ✅ ✅
      - ScrapPaper (300kb) ✅ ✅
      - TreeBark (300kb) ✅ ✅
      - TreeInterior ✅ ✅
        ~~- blue-water (1MB)~~
        ~~- red-sand (1MB)~~
    - [x] content images
      - Concho (300kb) ✅ ✅
      - MongoDBLogo (100kb) ✅ ✅
      - NodeJSLogo (100kb) ✅ ✅
    - [x] about images
      - ambassadorSignup (1MB) ✅ ✅
      - badges.png (500kb) ✅ ✅
      - dtmf_website (300kb) ✅ ✅
      - explorerSignup (1MB) ✅ ✅
      - login.jpeg (1MB) ✅ ✅
      - pai.png (300kb) ✅ ✅
    - [x] brand images
      - default_Avatar (300kb) ✅ ✅
      - diapr.gif (300kb) ✅ ✅ ✅
    - [x] Cloudinary images
- [x] Prevent users from logging in until server wakes up

## Week: December 1 - December 2

- [x] Optimize public landing pages
  - [x] Home
    - [x] Install Hero still while Hero GIF is still being fetched
    - [x] Meet Puerto Rico photos (< 50kb - 80kb)
    - [x] Track Your Journey graphic (< 50kb - 80kb)
  - [x] How It Works
    - [x] Videos (< 1.5mb - 2.0mb)
  - [x] About
    - [x] Panel/Sidebar image (< 30kb - 80kb)
    - [x] diapr GIF -> mp4 (< 100kb)
    - [x] Tech Stack icons (< 5kb - 15kb)
    - [x] Me & Pai (< 50kb - 80kb)
    - [x] Carousel images (< 50kb - 80kb)
  - [x] Resources
    - [x] Panel/Sidebar image (< 30kb - 80kb)
    - [x] Book icons (< 5kb - 15kb)
    - [x] Content images (< 50kb - 80kb)
    - [x] Organization logos (< 5kb - 15kb)
  - [x] Preload images for auth routes
    - [x] Login page
    - [x] Explorer signup page
    - [x] Ambassador signup page
  - [ ] Optimize internal application images
    - [ ] Badge Collection dashboard item
    - [ ] Badge Collection on Explorer Profile
    - [ ] Badge Collection to Explorer Details
    - [ ] Exploration header images
  - [ ] Compress Blue and Red Overlays
- [ ] Make badges larger
- [ ] Implement cache for badges, exploration data?
- [ ] Add voices to Brush Up Your Spanish
