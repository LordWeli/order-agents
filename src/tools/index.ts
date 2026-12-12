import type { Tool } from "./define-tool.js";
import { checkStock } from "./check-stock.js";
import { listOverdueOrders } from "./list-overdue-orders.js";
import { getOrder } from "./get_order.js";

export const tools: Tool[] = [checkStock, listOverdueOrders, getOrder];
