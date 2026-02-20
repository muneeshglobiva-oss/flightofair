#!/usr/bin/env python3

import requests
import json
import sys
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class TravelCampaignAPITest:
    def __init__(self):
        self.base_url = os.getenv('NEXT_PUBLIC_BASE_URL', 'https://fly-deals-campaign.preview.emergentagent.com')
        self.api_url = f"{self.base_url}/api"
        self.test_results = []
        self.created_leads = []
    
    def log_test(self, test_name, success, message):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        self.test_results.append({
            'test': test_name,
            'success': success,
            'message': message
        })
        print(f"{status}: {test_name} - {message}")
    
    def test_health_check(self):
        """Test GET /api - Health check endpoint"""
        try:
            response = requests.get(f"{self.api_url}/")
            if response.status_code == 200:
                data = response.json()
                if data.get('message') and data.get('version'):
                    self.log_test("Health Check", True, f"API running version {data.get('version')}")
                    return True
                else:
                    self.log_test("Health Check", False, "Missing message or version in response")
                    return False
            else:
                self.log_test("Health Check", False, f"Status code: {response.status_code}, Response: {response.text}")
                return False
        except Exception as e:
            self.log_test("Health Check", False, f"Request failed: {str(e)}")
            return False
    
    def test_valid_lead_submission(self):
        """Test POST /api/leads - Valid lead submission"""
        try:
            # Generate future date
            future_date = (datetime.now() + timedelta(days=30)).strftime('%Y-%m-%d')
            
            valid_lead = {
                "fullName": "John Smith",
                "email": "john.smith@email.com",
                "phone": "+1-555-123-4567",
                "fromAirport": "JFK",
                "toAirport": "LAX",
                "departureDate": future_date,
                "returnDate": (datetime.now() + timedelta(days=37)).strftime('%Y-%m-%d'),
                "airline": "American Airlines",
                "price": "599.99"
            }
            
            response = requests.post(f"{self.api_url}/leads", json=valid_lead)
            
            if response.status_code == 201:
                data = response.json()
                if data.get('success') and data.get('leadId'):
                    self.created_leads.append(data['leadId'])
                    self.log_test("Valid Lead Submission", True, f"Lead created with ID: {data['leadId']}")
                    return True
                else:
                    self.log_test("Valid Lead Submission", False, f"Missing success or leadId in response: {data}")
                    return False
            else:
                self.log_test("Valid Lead Submission", False, f"Status code: {response.status_code}, Response: {response.text}")
                return False
        except Exception as e:
            self.log_test("Valid Lead Submission", False, f"Request failed: {str(e)}")
            return False
    
    def test_invalid_email(self):
        """Test POST /api/leads - Invalid email format"""
        try:
            future_date = (datetime.now() + timedelta(days=30)).strftime('%Y-%m-%d')
            
            invalid_email_lead = {
                "fullName": "Jane Doe",
                "email": "invalid-email",  # Invalid format
                "phone": "+1-555-987-6543",
                "fromAirport": "LAX",
                "toAirport": "JFK",
                "departureDate": future_date,
                "airline": "Delta Airlines",
                "price": "750.00"
            }
            
            response = requests.post(f"{self.api_url}/leads", json=invalid_email_lead)
            
            if response.status_code == 400:
                data = response.json()
                if "Invalid email format" in data.get('error', ''):
                    self.log_test("Invalid Email Validation", True, "Properly rejected invalid email format")
                    return True
                else:
                    self.log_test("Invalid Email Validation", False, f"Wrong error message: {data.get('error')}")
                    return False
            else:
                self.log_test("Invalid Email Validation", False, f"Expected 400, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_test("Invalid Email Validation", False, f"Request failed: {str(e)}")
            return False
    
    def test_invalid_phone(self):
        """Test POST /api/leads - Invalid phone number"""
        try:
            future_date = (datetime.now() + timedelta(days=30)).strftime('%Y-%m-%d')
            
            invalid_phone_lead = {
                "fullName": "Bob Johnson",
                "email": "bob.johnson@email.com",
                "phone": "123",  # Too short
                "fromAirport": "LHR",
                "toAirport": "DXB",
                "departureDate": future_date,
                "airline": "Emirates",
                "price": "1200.00"
            }
            
            response = requests.post(f"{self.api_url}/leads", json=invalid_phone_lead)
            
            if response.status_code == 400:
                data = response.json()
                if "Invalid phone number" in data.get('error', ''):
                    self.log_test("Invalid Phone Validation", True, "Properly rejected invalid phone number")
                    return True
                else:
                    self.log_test("Invalid Phone Validation", False, f"Wrong error message: {data.get('error')}")
                    return False
            else:
                self.log_test("Invalid Phone Validation", False, f"Expected 400, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_test("Invalid Phone Validation", False, f"Request failed: {str(e)}")
            return False
    
    def test_missing_required_fields(self):
        """Test POST /api/leads - Missing required fields"""
        try:
            incomplete_lead = {
                "fullName": "Alice Brown",
                "email": "alice.brown@email.com",
                # Missing phone, fromAirport, toAirport, departureDate, airline, price
            }
            
            response = requests.post(f"{self.api_url}/leads", json=incomplete_lead)
            
            if response.status_code == 400:
                data = response.json()
                error_msg = data.get('error', '')
                if "Missing required fields" in error_msg:
                    # Check if it mentions specific missing fields
                    missing_fields = ['phone', 'fromAirport', 'toAirport', 'departureDate', 'airline', 'price']
                    found_fields = [field for field in missing_fields if field in error_msg]
                    if len(found_fields) >= 3:  # Should mention at least some missing fields
                        self.log_test("Missing Required Fields", True, f"Properly identified missing fields: {error_msg}")
                        return True
                    else:
                        self.log_test("Missing Required Fields", False, f"Didn't identify enough missing fields: {error_msg}")
                        return False
                else:
                    self.log_test("Missing Required Fields", False, f"Wrong error message: {error_msg}")
                    return False
            else:
                self.log_test("Missing Required Fields", False, f"Expected 400, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_test("Missing Required Fields", False, f"Request failed: {str(e)}")
            return False
    
    def test_retrieve_leads(self):
        """Test GET /api/leads - Retrieve all leads"""
        try:
            response = requests.get(f"{self.api_url}/leads")
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'leads' in data and 'count' in data:
                    leads = data['leads']
                    count = data['count']
                    
                    # Check if the count matches the array length
                    if len(leads) == count:
                        # Check if our created lead is in the list
                        if self.created_leads and any(lead.get('id') in self.created_leads for lead in leads):
                            self.log_test("Retrieve Leads", True, f"Successfully retrieved {count} leads, including our test lead")
                            return True
                        elif count > 0:
                            self.log_test("Retrieve Leads", True, f"Successfully retrieved {count} leads")
                            return True
                        else:
                            self.log_test("Retrieve Leads", True, "Successfully retrieved leads (empty database)")
                            return True
                    else:
                        self.log_test("Retrieve Leads", False, f"Count mismatch: reported {count}, actual array length {len(leads)}")
                        return False
                else:
                    self.log_test("Retrieve Leads", False, f"Missing success, leads, or count in response: {data}")
                    return False
            else:
                self.log_test("Retrieve Leads", False, f"Status code: {response.status_code}, Response: {response.text}")
                return False
        except Exception as e:
            self.log_test("Retrieve Leads", False, f"Request failed: {str(e)}")
            return False
    
    def test_create_multiple_leads(self):
        """Test creating multiple leads with realistic data"""
        try:
            future_date1 = (datetime.now() + timedelta(days=45)).strftime('%Y-%m-%d')
            future_date2 = (datetime.now() + timedelta(days=60)).strftime('%Y-%m-%d')
            
            test_leads = [
                {
                    "fullName": "Maria Garcia",
                    "email": "maria.garcia@email.com",
                    "phone": "+1-555-234-5678",
                    "fromAirport": "LAX",
                    "toAirport": "LHR",
                    "departureDate": future_date1,
                    "airline": "British Airways",
                    "price": "899.50"
                },
                {
                    "fullName": "Ahmed Hassan",
                    "email": "ahmed.hassan@email.com",
                    "phone": "+971-50-123-4567",
                    "fromAirport": "DXB",
                    "toAirport": "JFK",
                    "departureDate": future_date2,
                    "returnDate": (datetime.now() + timedelta(days=75)).strftime('%Y-%m-%d'),
                    "airline": "Emirates",
                    "price": "1350.75"
                }
            ]
            
            success_count = 0
            for i, lead in enumerate(test_leads):
                response = requests.post(f"{self.api_url}/leads", json=lead)
                if response.status_code == 201:
                    data = response.json()
                    if data.get('success') and data.get('leadId'):
                        self.created_leads.append(data['leadId'])
                        success_count += 1
                
            if success_count == len(test_leads):
                self.log_test("Multiple Leads Creation", True, f"Successfully created {success_count} additional test leads")
                return True
            else:
                self.log_test("Multiple Leads Creation", False, f"Only created {success_count} out of {len(test_leads)} leads")
                return False
                
        except Exception as e:
            self.log_test("Multiple Leads Creation", False, f"Request failed: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all test cases"""
        print("="*70)
        print("🧪 TRAVEL CAMPAIGN API TESTING SUITE")
        print("="*70)
        print(f"Testing API at: {self.api_url}")
        print("-"*70)
        
        # Run tests in order
        tests = [
            self.test_health_check,
            self.test_valid_lead_submission,
            self.test_invalid_email,
            self.test_invalid_phone,
            self.test_missing_required_fields,
            self.test_create_multiple_leads,
            self.test_retrieve_leads,
        ]
        
        for test in tests:
            try:
                test()
            except Exception as e:
                self.log_test(test.__name__, False, f"Unexpected error: {str(e)}")
            print("-"*70)
        
        # Summary
        passed = sum(1 for result in self.test_results if result['success'])
        failed = len(self.test_results) - passed
        
        print("\n" + "="*70)
        print("📊 TEST SUMMARY")
        print("="*70)
        print(f"Total Tests: {len(self.test_results)}")
        print(f"✅ Passed: {passed}")
        print(f"❌ Failed: {failed}")
        print(f"Success Rate: {(passed/len(self.test_results)*100):.1f}%")
        
        if failed > 0:
            print("\n🚨 FAILED TESTS:")
            for result in self.test_results:
                if not result['success']:
                    print(f"   - {result['test']}: {result['message']}")
        
        print("="*70)
        
        return failed == 0

if __name__ == "__main__":
    tester = TravelCampaignAPITest()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)