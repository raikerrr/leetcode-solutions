/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */

/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    // Dummy head simplifies building the result list without edge-case null checks
    const dummyHead = new ListNode(0);
    let current = dummyHead;
    let carry = 0;

    // Continue while either list still has nodes OR a leftover carry remains
    while (l1 !== null || l2 !== null || carry > 0) {
        const val1 = l1 !== null ? l1.val : 0;
        const val2 = l2 !== null ? l2.val : 0;

        const sum = val1 + val2 + carry;
        carry = Math.floor(sum / 10); // Extract carry (1 if sum >= 10, else 0)
        
        // Create next node with the single digit remainder
        current.next = new ListNode(sum % 10);
        current = current.next;

        // Advance input pointers if nodes exist
        if (l1 !== null) l1 = l1.next;
        if (l2 !== null) l2 = l2.next;
    }

    return dummyHead.next;
};