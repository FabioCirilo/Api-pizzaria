import { ListByCategoryService } from '../../services/products/ListByCategoryService.js';
class ListByCategoryController {
    async handle(req, res) {
        const category_id = req.query.category_id;
        const listByCategory = new ListByCategoryService();
        const products = await listByCategory.execute({ category_id });
        return res.json(products);
    }
}
export { ListByCategoryController };
//# sourceMappingURL=ListByCategoryController.js.map