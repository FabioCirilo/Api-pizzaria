import { ListCategoryService } from '../../services/category/ListCategoryService.js';
class ListCategoryController {
    async handle(req, res) {
        const listCategoryService = new ListCategoryService();
        const listCategory = await listCategoryService.execute();
        return res.json(listCategory);
    }
}
export { ListCategoryController };
//# sourceMappingURL=ListCategoryController.js.map