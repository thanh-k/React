import Dashboard from "../pages/backend/dashboard";
import { BannerAdd, BannerEdit, BannerList,BannerDetail } from "../pages/backend/banner";
import { BrandAdd, BrandEdit, BrandList, BrandDetail } from "../pages/backend/brand";
import { CategoryAdd, CategoryEdit, CategoryList,CategoryDetail } from "../pages/backend/category";
import { ContactAdd, ContactEdit, ContactList ,ContactDetail,ReplyContact} from "../pages/backend/contact";
import { ProductAdd, ProductEdit, ProductList,ProductDetail } from "../pages/backend/product";
import { PostAdd, PostEdit, PostList,PostDetail } from "../pages/backend/post";
import { TopicAdd, TopicEdit, TopicList,TopicDetail } from "../pages/backend/topic";
import { UserAdd, UserEdit, UserList,UserDetail } from "../pages/backend/user";
import { OrderAdd, OrderEdit, OrderList,OrderDetail } from "../pages/backend/order";
import { MenuAdd, MenuEdit, MenuList,MenuDetail } from "../pages/backend/menu";


const adminRoutes = [
    { path: "", element: Dashboard },
    // Banner Routes
    { path: "banner", element: BannerList },
    { path: "banner/add", element: BannerAdd },
    { path: "banner/edit/:id", element: BannerEdit },
    { path: "banner/:id", element: BannerDetail },
    // Brand Routes
    { path: "brand", element: BrandList },
    { path: "brand/add", element: BrandAdd },
    { path: "brand/edit/:id", element: BrandEdit },
    { path: "brand/:id", element: BrandDetail },               // <-- Thêm dòng này
    // Category Routes
    { path: "category", element: CategoryList },
    { path: "category/add", element: CategoryAdd },
    { path: "category/edit/:id", element: CategoryEdit },
    { path: "category/:id", element: CategoryDetail },         // <-- Thêm dòng này
    // Contact Routes
    { path: "contact", element: ContactList },
    { path: "contact/add", element: ContactAdd },
    { path: "contact/edit/:id", element: ContactEdit },
    { path: "contact/:id", element: ContactDetail }, 
    { path: "contact/rep/:id", element: ReplyContact },         
    // Product Routes
    { path: "product", element: ProductList },
    { path: "product/add", element: ProductAdd },
    { path: "product/edit/:id", element: ProductEdit },
    { path: "product/:id", element: ProductDetail },           // <-- Thêm dòng này
    // Post Routes
    { path: "post", element: PostList },
    { path: "post/add", element: PostAdd },
    { path: "post/edit/:id", element: PostEdit },
    { path: "post/:id", element: PostDetail },                 // <-- Thêm dòng này
    // Topic Routes
    { path: "topic", element: TopicList },
    { path: "topic/add", element: TopicAdd },
    { path: "topic/edit/:id", element: TopicEdit },
    { path: "topic/:id", element: TopicDetail },               // <-- Thêm dòng này
    // User Routes
    { path: "user", element: UserList },
    { path: "user/add", element: UserAdd },
    { path: "user/edit/:id", element: UserEdit },
    { path: "user/:id", element: UserDetail },                 // <-- Thêm dòng này
    // Order Routes
    { path: "order", element: OrderList },
    { path: "order/add", element: OrderAdd },
    { path: "order/edit/:id", element: OrderEdit },
    { path: "order/:id", element: OrderDetail },               // <-- Thêm dòng này
    // Menu Routes
    { path: "menu", element: MenuList },
    { path: "menu/add", element: MenuAdd },
    { path: "menu/edit/:id", element: MenuEdit },
    { path: "menu/:id", element: MenuDetail },                 // <-- Thêm dòng này
];

export default adminRoutes;
