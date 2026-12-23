def test_create_group(client):
    response = client.post(
        "/api/v1/groups/",
        headers={"X-User-ID": "test-user-001"},
        json={
            "name": "Automated Test Group",
            "description": "Created using pytest",
        },
    )

    # Check HTTP status.
    assert response.status_code == 201

    # Check response data.
    data = response.json()

    assert data["name"] == "Automated Test Group"
    assert data["description"] == "Created using pytest"
    assert data["created_by"] == "test-user-001"

    # Check that a group ID was generated.
    assert data["id"] is not None
def test_get_user_groups(client):
    headers = {"X-User-ID": "test-user-002"}

    # First, create a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=headers,
        json={
            "name": "Retrieval Test Group",
            "description": "Testing group retrieval",
        },
    )

    assert create_response.status_code == 201

    # Retrieve groups belonging to the same user.
    response = client.get(
        "/api/v1/groups/",
        headers=headers,
    )

    assert response.status_code == 200

    groups = response.json()

    assert len(groups) == 1
    assert groups[0]["name"] == "Retrieval Test Group"
    assert groups[0]["created_by"] == "test-user-002"
def test_get_group_by_id(client):
    headers = {"X-User-ID": "test-user-003"}

    # Create a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=headers,
        json={
            "name": "Single Group Test",
            "description": "Testing retrieval by ID",
        },
    )

    assert create_response.status_code == 201

    group_id = create_response.json()["id"]

    # Retrieve that specific group.
    response = client.get(
        f"/api/v1/groups/{group_id}",
        headers=headers,
    )

    assert response.status_code == 200
    assert response.json()["id"] == group_id
    assert response.json()["name"] == "Single Group Test"
    assert response.json()["created_by"] == "test-user-003"
def test_update_group(client):
    headers = {"X-User-ID": "test-user-004"}

    # Create a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=headers,
        json={
            "name": "Original Group Name",
            "description": "Original description",
        },
    )

    assert create_response.status_code == 201

    group_id = create_response.json()["id"]

    # Update the group.
    update_response = client.patch(
        f"/api/v1/groups/{group_id}",
        headers=headers,
        json={
            "name": "Updated Group Name",
            "description": "Updated description",
        },
    )

    assert update_response.status_code == 200

    updated_group = update_response.json()

    assert updated_group["id"] == group_id
    assert updated_group["name"] == "Updated Group Name"
    assert updated_group["description"] == "Updated description"
    assert updated_group["created_by"] == "test-user-004"
def test_delete_group(client):
    headers = {"X-User-ID": "test-user-005"}

    # Create a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=headers,
        json={
            "name": "Group To Delete",
            "description": "Testing group deletion",
        },
    )

    assert create_response.status_code == 201

    group_id = create_response.json()["id"]

    # Delete the group.
    delete_response = client.delete(
        f"/api/v1/groups/{group_id}",
        headers=headers,
    )

    assert delete_response.status_code == 204

    # Confirm that the group no longer exists.
    get_response = client.get(
        f"/api/v1/groups/{group_id}",
        headers=headers,
    )

    assert get_response.status_code == 404
def test_member_cannot_update_group(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Authorization Test Group",
            "description": "Testing member permissions",
        },
    )

    assert create_response.status_code == 201

    group_id = create_response.json()["id"]

    # Add a member through the invitation workflow.
    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201

    invitation_id = invitation_response.json()["id"]

    # Member accepts the invitation.
    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    # Member attempts to update group details.
    update_response = client.patch(
        f"/api/v1/groups/{group_id}",
        headers=member_headers,
        json={"name": "Unauthorized Update"},
    )

    assert update_response.status_code == 403
    assert update_response.json()["detail"] == (
        "Only admins can update group details"
    )
def test_non_member_cannot_access_group(client):
    admin_headers = {"X-User-ID": "admin-user"}
    non_member_headers = {"X-User-ID": "outsider-user"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Private Group",
            "description": "Testing access restrictions",
        },
    )

    assert create_response.status_code == 201

    group_id = create_response.json()["id"]

    # A non-member attempts to access the group.
    response = client.get(
        f"/api/v1/groups/{group_id}",
        headers=non_member_headers,
    )

    assert response.status_code == 403
    assert response.json()["detail"] == (
        "You are not a member of this group"
    )
def test_member_cannot_view_group_invitations(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Permission Test",
            "description": "Testing invitation permissions",
        },
    )

    assert create_response.status_code == 201

    group_id = create_response.json()["id"]

    # Admin invites a member.
    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201

    # Member accepts the invitation.
    invitation_id = invitation_response.json()["id"]

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    # Member attempts to view all group invitations.
    response = client.get(
        f"/api/v1/groups/{group_id}/invitations",
        headers=member_headers,
    )

    assert response.status_code == 403
    assert response.json()["detail"] == (
        "Only admins can view group invitations"
    )
def test_member_cannot_change_member_role(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Role Permission Test",
            "description": "Testing role permissions",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    # Admin invites a member.
    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    # Member accepts the invitation.
    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    # Member attempts to promote themselves to ADMIN.
    response = client.patch(
        f"/api/v1/groups/{group_id}/members/member-user/role",
        headers=member_headers,
        json={"role": "ADMIN"},
    )

    assert response.status_code == 403
    assert response.json()["detail"] == (
        "Only admins can change member roles"
    )
def test_member_cannot_remove_another_member(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Remove Permission Test",
            "description": "Testing member removal permissions",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    # Admin invites a member.
    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    # Member accepts the invitation.
    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    # Member attempts to remove the admin.
    response = client.delete(
        f"/api/v1/groups/{group_id}/members/admin-user",
        headers=member_headers,
    )

    assert response.status_code == 403
    assert response.json()["detail"] == (
        "Only admins can remove members"
    )
def test_admin_can_invite_member(client):
    admin_headers = {"X-User-ID": "admin-user"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Creation Test",
            "description": "Testing invitation creation",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    # Admin invites another user.
    response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "new-member"},
    )

    assert response.status_code == 201

    invitation = response.json()

    assert invitation["group_id"] == group_id
    assert invitation["invited_user_id"] == "new-member"
    assert invitation["invited_by"] == "admin-user"
    assert invitation["status"] == "PENDING"
    assert invitation["id"] is not None
def test_invited_user_can_accept_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "new-member"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Acceptance Test",
            "description": "Testing invitation acceptance",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    # Admin sends an invitation.
    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "new-member"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    # Invited user accepts.
    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200
    assert accept_response.json()["status"] == "ACCEPTED"

    # Verify the new member appears in the group.
    members_response = client.get(
        f"/api/v1/groups/{group_id}/members",
        headers=admin_headers,
    )

    assert members_response.status_code == 200

    member_ids = [
        member["user_id"]
        for member in members_response.json()
    ]

    assert "new-member" in member_ids
def test_invited_user_can_reject_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    invited_headers = {"X-User-ID": "invited-user"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Rejection Test",
            "description": "Testing invitation rejection",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    # Admin sends an invitation.
    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "invited-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    # Invited user rejects the invitation.
    response = client.post(
        f"/api/v1/invitations/{invitation_id}/reject",
        headers=invited_headers,
    )

    assert response.status_code == 200
    assert response.json()["status"] == "REJECTED"

    # Verify the invited user was not added as a member.
    members_response = client.get(
        f"/api/v1/groups/{group_id}/members",
        headers=admin_headers,
    )

    assert members_response.status_code == 200

    member_ids = [
        member["user_id"]
        for member in members_response.json()
    ]

    assert "invited-user" not in member_ids
def test_admin_can_cancel_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}

    # Admin creates a group.
    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Cancellation Test",
            "description": "Testing invitation cancellation",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    # Admin sends an invitation.
    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "new-member"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    # Admin cancels the invitation.
    response = client.delete(
        f"/api/v1/invitations/{invitation_id}",
        headers=admin_headers,
    )

    assert response.status_code == 200
    assert response.json()["status"] == "CANCELLED"
def test_admin_can_remove_member(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Remove Member Test",
            "description": "Testing member removal",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    response = client.delete(
        f"/api/v1/groups/{group_id}/members/member-user",
        headers=admin_headers,
    )

    assert response.status_code == 204
def test_member_can_leave_group(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Member Leave Test",
            "description": "Testing member leaving group",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    response = client.post(
        f"/api/v1/groups/{group_id}/leave",
        headers=member_headers,
    )

    assert response.status_code == 204
def test_last_admin_cannot_leave_group(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Last Admin Test",
            "description": "Testing last admin protection",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.post(
        f"/api/v1/groups/{group_id}/leave",
        headers=admin_headers,
    )

    assert response.status_code == 400
def test_user_can_view_received_invitations(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Received Invitations Test",
            "description": "Testing received invitations",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201

    response = client.get(
        "/api/v1/invitations/received",
        headers=member_headers,
    )

    assert response.status_code == 200
    assert len(response.json()) >= 1
    assert any(
        invitation["invited_user_id"] == "member-user"
        for invitation in response.json()
    )
def test_other_user_cannot_accept_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    invited_headers = {"X-User-ID": "member-user"}
    other_headers = {"X-User-ID": "other-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Security Test",
            "description": "Testing invitation authorization",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=other_headers,
    )

    assert response.status_code == 403
def test_non_member_cannot_view_group_members(client):
    admin_headers = {"X-User-ID": "admin-user"}
    other_headers = {"X-User-ID": "other-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Member List Security Test",
            "description": "Testing member list authorization",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.get(
        f"/api/v1/groups/{group_id}/members",
        headers=other_headers,
    )

    assert response.status_code == 403
def test_group_member_can_view_group_members(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Member List Success Test",
            "description": "Testing authorized member list access",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.get(
        f"/api/v1/groups/{group_id}/members",
        headers=admin_headers,
    )

    assert response.status_code == 200
    assert len(response.json()) >= 1
def test_admin_can_change_member_role(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Role Update Test",
            "description": "Testing admin role updates",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    role_response = client.patch(
        f"/api/v1/groups/{group_id}/members/member-user/role",
        headers=admin_headers,
        json={"role": "ADMIN"},
    )

    assert role_response.status_code == 200
    assert role_response.json()["role"] == "ADMIN"
def test_admin_cannot_assign_invalid_member_role(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invalid Role Test",
            "description": "Testing invalid roles",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.patch(
        f"/api/v1/groups/{group_id}/members/admin-user/role",
        headers=admin_headers,
        json={"role": "SUPER_ADMIN"},
    )

    assert response.status_code == 422
def test_admin_cannot_change_nonexistent_member_role(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Missing Member Test",
            "description": "Testing nonexistent member",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.patch(
        f"/api/v1/groups/{group_id}/members/nonexistent-user/role",
        headers=admin_headers,
        json={"role": "ADMIN"},
    )

    assert response.status_code == 404
def test_admin_cannot_demote_last_admin(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Last Admin Protection Test",
            "description": "Testing last admin protection",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.patch(
        f"/api/v1/groups/{group_id}/members/admin-user/role",
        headers=admin_headers,
        json={"role": "MEMBER"},
    )

    assert response.status_code == 400
def test_admin_cannot_remove_nonexistent_member(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Missing Member Removal Test",
            "description": "Testing nonexistent member removal",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.delete(
        f"/api/v1/groups/{group_id}/members/nonexistent-user",
        headers=admin_headers,
    )

    assert response.status_code == 404
def test_admin_cannot_remove_last_admin(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Last Admin Removal Test",
            "description": "Testing last admin removal protection",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.delete(
        f"/api/v1/groups/{group_id}/members/admin-user",
        headers=admin_headers,
    )

    assert response.status_code == 400
def test_non_member_cannot_remove_group_member(client):
    admin_headers = {"X-User-ID": "admin-user"}
    outsider_headers = {"X-User-ID": "outsider-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Unauthorized Removal Test",
            "description": "Testing non-member access",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.delete(
        f"/api/v1/groups/{group_id}/members/admin-user",
        headers=outsider_headers,
    )

    assert response.status_code == 403
def test_non_member_cannot_leave_group(client):
    admin_headers = {"X-User-ID": "admin-user"}
    outsider_headers = {"X-User-ID": "outsider-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Unauthorized Leave Test",
            "description": "Testing non-member leave protection",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.post(
        f"/api/v1/groups/{group_id}/leave",
        headers=outsider_headers,
    )

    assert response.status_code == 404
def test_admin_can_leave_when_another_admin_exists(client):
    admin_headers = {"X-User-ID": "admin-user"}
    second_admin_headers = {"X-User-ID": "second-admin"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Multiple Admin Leave Test",
            "description": "Testing safe admin departure",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "second-admin"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=second_admin_headers,
    )

    assert accept_response.status_code == 200

    promote_response = client.patch(
        f"/api/v1/groups/{group_id}/members/second-admin/role",
        headers=admin_headers,
        json={"role": "ADMIN"},
    )

    assert promote_response.status_code == 200

    leave_response = client.post(
        f"/api/v1/groups/{group_id}/leave",
        headers=admin_headers,
    )

    assert leave_response.status_code == 204
def test_admin_cannot_send_duplicate_pending_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Duplicate Invitation Test",
            "description": "Testing duplicate invitations",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_data = {
        "invited_user_id": "member-user"
    }

    first_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json=invitation_data,
    )

    assert first_response.status_code == 201

    second_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json=invitation_data,
    )

    assert second_response.status_code == 400
def test_member_cannot_invite_new_member(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Authorization Test",
            "description": "Testing invitation permissions",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=member_headers,
        json={"invited_user_id": "another-user"},
    )

    assert response.status_code == 403
def test_non_member_cannot_invite_users(client):
    admin_headers = {"X-User-ID": "admin-user"}
    outsider_headers = {"X-User-ID": "outsider-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Outsider Invitation Test",
            "description": "Testing outsider permissions",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=outsider_headers,
        json={"invited_user_id": "another-user"},
    )

    assert response.status_code == 403
def test_non_member_cannot_cancel_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    outsider_headers = {"X-User-ID": "outsider-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Cancellation Test",
            "description": "Testing cancellation permissions",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    response = client.delete(
        f"/api/v1/invitations/{invitation_id}",
        headers=outsider_headers,
    )

    assert response.status_code == 403
def test_non_invited_user_cannot_accept_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    outsider_headers = {"X-User-ID": "outsider-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Ownership Test",
            "description": "Testing invitation ownership",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=outsider_headers,
    )

    assert response.status_code == 403
def test_non_invited_user_cannot_reject_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    outsider_headers = {"X-User-ID": "outsider-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Invitation Rejection Ownership Test",
            "description": "Testing invitation rejection ownership",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    response = client.post(
        f"/api/v1/invitations/{invitation_id}/reject",
        headers=outsider_headers,
    )

    assert response.status_code == 403
def test_user_cannot_accept_cancelled_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Cancelled Invitation Test",
            "description": "Testing cancelled invitations",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    cancel_response = client.delete(
        f"/api/v1/invitations/{invitation_id}",
        headers=admin_headers,
    )

    assert cancel_response.status_code == 200

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 400
def test_user_cannot_reject_cancelled_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Cancelled Rejection Test",
            "description": "Testing cancelled invitation rejection",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    cancel_response = client.delete(
        f"/api/v1/invitations/{invitation_id}",
        headers=admin_headers,
    )

    assert cancel_response.status_code == 200

    reject_response = client.post(
        f"/api/v1/invitations/{invitation_id}/reject",
        headers=member_headers,
    )

    assert reject_response.status_code == 400
def test_admin_cannot_cancel_invitation_twice(client):
    admin_headers = {"X-User-ID": "admin-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Repeated Cancellation Test",
            "description": "Testing repeated cancellation",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    first_cancel = client.delete(
        f"/api/v1/invitations/{invitation_id}",
        headers=admin_headers,
    )

    assert first_cancel.status_code == 200

    second_cancel = client.delete(
        f"/api/v1/invitations/{invitation_id}",
        headers=admin_headers,
    )

    assert second_cancel.status_code == 400
def test_admin_cannot_cancel_accepted_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Accepted Invitation Cancellation Test",
            "description": "Testing accepted invitation cancellation",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    cancel_response = client.delete(
        f"/api/v1/invitations/{invitation_id}",
        headers=admin_headers,
    )

    assert cancel_response.status_code == 400
def test_user_cannot_reject_accepted_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Accepted Invitation Rejection Test",
            "description": "Testing accepted invitation rejection",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 200

    reject_response = client.post(
        f"/api/v1/invitations/{invitation_id}/reject",
        headers=member_headers,
    )

    assert reject_response.status_code == 400
def test_user_cannot_accept_rejected_invitation(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Rejected Invitation Acceptance Test",
            "description": "Testing rejected invitation acceptance",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    reject_response = client.post(
        f"/api/v1/invitations/{invitation_id}/reject",
        headers=member_headers,
    )

    assert reject_response.status_code == 200

    accept_response = client.post(
        f"/api/v1/invitations/{invitation_id}/accept",
        headers=member_headers,
    )

    assert accept_response.status_code == 400
def test_user_cannot_reject_invitation_twice(client):
    admin_headers = {"X-User-ID": "admin-user"}
    member_headers = {"X-User-ID": "member-user"}

    create_response = client.post(
        "/api/v1/groups/",
        headers=admin_headers,
        json={
            "name": "Repeated Rejection Test",
            "description": "Testing repeated invitation rejection",
        },
    )

    assert create_response.status_code == 201
    group_id = create_response.json()["id"]

    invitation_response = client.post(
        f"/api/v1/groups/{group_id}/invitations",
        headers=admin_headers,
        json={"invited_user_id": "member-user"},
    )

    assert invitation_response.status_code == 201
    invitation_id = invitation_response.json()["id"]

    first_reject = client.post(
        f"/api/v1/invitations/{invitation_id}/reject",
        headers=member_headers,
    )

    assert first_reject.status_code == 200

    second_reject = client.post(
        f"/api/v1/invitations/{invitation_id}/reject",
        headers=member_headers,
    )

    assert second_reject.status_code == 400