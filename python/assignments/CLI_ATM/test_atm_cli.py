import unittest
import atm_cli

class Testatm_cli (unittest.TestCase):
    def setUp(self):
        atm_cli.transactions.clear()
        atm_cli.balance = 0
        atm_cli.pin="0000"

    def test_create_user_pin(self):
            result = atm_cli.create_user_pin("0000")
            self.assertFalse(result)
            result = atm_cli.create_user_pin("123")
            self.assertFalse(result)
            result = atm_cli.create_user_pin('1234')
            self.assertTrue(result)
            
    def test_get_user_pin(self):
        atm_cli.create_user_pin("1234")
        result = atm_cli.get_user_pin()
        self.assertEqual(result, "1234")
        result = atm_cli.get_user_pin()
        self.assertNotEqual(result, "0000")

    def test_deposit(self):
         result = atm_cli.deposit(0)
         self.assertFalse(result)
         result = atm_cli.deposit(-100)
         self.assertFalse(result)
         result = atm_cli.deposit(1200)
         self.assertTrue(result)
         result = atm_cli.check_balance()
         self.assertEqual(result, 1200)
         result = atm_cli.deposit(100.30)
         self.assertTrue(result)
         result = atm_cli.check_balance()
         self.assertEqual(result, 1300.30) 

    def test_withdraw(self):
         result = atm_cli.withdraw(500000)
         self.assertFalse(result)
         atm_cli.deposit(1300.30)
         result = atm_cli.check_balance()
         self.assertEqual(result, 1300.30)

         result = atm_cli.withdraw(0)
         self.assertFalse(result)
         result = atm_cli.check_balance()
         self.assertEqual(result, 1300.30)

         result = atm_cli.withdraw(-100)
         self.assertFalse(result)
         result = atm_cli.check_balance()
         self.assertEqual(result, 1300.30)

         result=atm_cli.withdraw(100)
         self.assertTrue(result)
         result =atm_cli.check_balance()
         self.assertEqual(result, 1200.30)

         atm_cli.withdraw(1200.30)
         result = atm_cli.check_balance()
         self.assertEqual(result, 0)

         atm_cli.withdraw(120)
         result = atm_cli.check_balance()
         self.assertEqual(result, 0)

    def test_get_transactions_based_on_threshold_amount(self):
         atm_cli.deposit(2000)
         atm_cli.deposit(500000)
         atm_cli.deposit(50)
         atm_cli.deposit(1000)
         atm_cli.deposit(1500)
         atm_cli.withdraw(60)
         atm_cli.withdraw(70000000)
         atm_cli.withdraw(5000)
         atm_cli.withdraw(500)
         expectedResult = [
              ['deposit', 2000, 2000],
              ['deposit', 500000, 502000],
              ['withdraw', -5000, 499490]
         ]
         actualResult = atm_cli.get_transactions_based_on_threshold_amount(2000)
         self.assertEqual(expectedResult, actualResult)
         