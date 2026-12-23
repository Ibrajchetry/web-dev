#include <stdio.h>

int main() {
    unsigned int M, Q;
    unsigned int A = 0;
    unsigned int C = 0;
    int n, i;

    printf("Enter multiplicand (M): ");
    scanf("%u", &M);

    printf("Enter multiplier (Q): ");
    scanf("%u", &Q);

    printf("Enter number of bits: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {

        // Step 1: Check Q0 (LSB of Q)
        if (Q & 1) {
            unsigned int temp = A + M;

            // Check carry
            if (temp < A)
                C = 1;
            else
                C = 0;

            A = temp;
        }

        // Step 2: Shift Right (C, A, Q)

        // Shift Q right and insert LSB of A into MSB of Q
        Q = (Q >> 1) | ((A & 1) << (n - 1));

        // Shift A right and insert Carry into MSB of A
        A = (A >> 1) | (C << (n - 1));

        C = 0;  // Reset carry after shift
    }

    printf("\nProduct = %u\n", (A << n) | Q);

    return 0;
}
