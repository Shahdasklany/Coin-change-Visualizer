
def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    previous_coin = [None] * (amount +1)

    dp[0] = 0

    for i in range (1, amount +1):
        for coin in coins:
            if i >= coin:

                if dp[i - coin] +1 <dp[i]:
                    
                    dp[i] = dp[i - coin] +1
                    previous_coin[i] = coin
                
    if dp[amount] == float('inf'):
        return -1, [], dp

    # Reconstruct the selected coins
    selected_coins = []
    current = amount

    while current > 0:

        coin = previous_coin[current]

        selected_coins.append(coin)
        current -= coin

    return dp[amount], selected_coins, dp

#Test
coins = [1,2,5]
amount = 11

result, selected, dp_table = coin_change(coins,amount)

print("Minimum coins:", result)
print("Selected coins:", selected)
print("DP Table:", dp_table)