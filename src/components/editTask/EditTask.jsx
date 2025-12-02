import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useDispatch } from 'react-redux';
import { editTask } from '../../JS/actions/toDoactions';
import { Form } from 'react-bootstrap';

/**
 * EditTask component
 * - Renders a button that opens a modal to edit the task description
 */
function EditTask({task}) {
  // Local UI state for modal visibility
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // Local state for the controlled input inside the modal
  const [descriptionEdited, setDescriptionEdited] = useState (task.description);
  const dispatch = useDispatch();

  // Handle form submission: dispatch editTask action and close modal
  const handleEditTask = (e) =>{
    e.preventDefault();
    // Dispatch action to update description in the store
    dispatch(editTask(task.id,descriptionEdited));
    handleClose();
  } 

  return (
    <>
      {/* Button to open the edit modal */}
      <Button variant="warning" onClick={handleShow}>
       Edit
      </Button>

      {/* Modal containing the edit form */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleEditTask}>
           <Modal.Body>
              <Form.Group className="mb-3">
                {/* Controlled input bound to descriptionEdited */}
                <Form.Control type="text"  
                  required value={descriptionEdited}
                  onChange={(e) => setDescriptionEdited(e.target.value)} /> 
              </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" type="submit">
              Edit Task
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}

export default EditTask;